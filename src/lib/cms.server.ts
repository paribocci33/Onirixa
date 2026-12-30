// Server-only editorial CMS. Never expose Blob credentials or drafts to clients.
import { get, head, put, BlobNotFoundError } from "@vercel/blob";
import { legacySeeds, legacyCovers } from "./legacy-articles.server";
import { articleSeo, seoHead, baselineCatalog, dossiers, dossierIds, validDossiers, dossierPage, articleDossierLinks, type PublicArticle } from "./editorial-seo.server";

const STORE = "onirixa-cms/articles-v1.json";
const COOKIE = "onirixa_editor_session";
const MAX_FORM = 3_000_000;
const MAX_COVER = 1_800_000;
const sections = ["Esteri", "Tecnologia", "Economia", "Opinioni", "Reportage"] as const;
type Section = (typeof sections)[number];
type ArticleFormat = "standard" | "bocciata";
const bocciataPrefix = /^La bocciata · RUBRICA DEL DIRETTORE —\s*/i;
const bocciataAlt = "Disegno a penna di un uomo in giacca che lancia una boccia";
type ArticleVersion = { title: string; author: string; category: Section; excerpt: string; body: string; cover?: string; coverAlt: string; coverCredit: string; dossiers?: string[]; format?: ArticleFormat; pullQuote?: string; };
type Article = { id: string; slug: string; updatedAt: string; draft: ArticleVersion; live?: ArticleVersion & { publishAt: string }; legacyOverride?: boolean };
type State = { version: 1; articles: Article[] };
const legacySlugSet = new Set<string>(legacySeeds.map(s => s.slug));
const legacyEntry = (a: Article) => a.id === "legacy-"+a.slug && legacySlugSet.has(a.slug);
const legacyCover = (key?:string) => key?.startsWith("legacy:") ? legacyCovers[key.slice(7)] : undefined;
function mergeLegacy(state: State) {
  const ids = new Set(state.articles.map(a => a.id)); let imported = 0;
  for (const s of legacySeeds) {
    const id = "legacy-"+s.slug; if(ids.has(id)) continue;
    const publishAt = s.date+"T12:00:00.000Z";
    const draft: ArticleVersion = { title:s.title, author:s.author, category:s.category, excerpt:s.excerpt, body:s.body, cover: "cover" in s ? s.cover : undefined, coverAlt:s.coverAlt, coverCredit:s.coverCredit, dossiers:dossierIds(s.slug) };
    state.articles.push({id,slug:s.slug,updatedAt:publishAt,draft,live:{...draft,publishAt}}); imported++;
  }
  return {state,imported};
}
function formatFor(a?:Article, v?:ArticleVersion):ArticleFormat {
  if(v?.format==="standard"||v?.format==="bocciata")return v.format;
  return v&&(bocciataPrefix.test(v.excerpt)||Boolean(a&&legacyEntry(a)&&legacySeeds.some(s=>s.slug===a.slug&&s.displayCategory==="La bocciata")))?"bocciata":"standard";
}
function displayExcerpt(v:ArticleVersion) { return v.format==="bocciata"?v.excerpt.replace(bocciataPrefix,""):v.excerpt; }
function editorialLabel(a:Article, v:ArticleVersion) { if(v.format==="bocciata")return "La bocciata"; const s=legacySeeds.find(x=>x.slug===a.slug&&legacyEntry(a)); return s&&s.category===v.category&&!(v.format==="standard"&&s.displayCategory==="La bocciata")?s.displayCategory:v.category; }
// Keep the director’s column signature visible; retain the named author in article SEO and private drafts.
const displayAuthor=(category:string,author:string)=>category==="La bocciata"?"":author;
function bocciataParts(body:string) {
  const blocks=body.split(/\n\s*\n/).map(x=>x.trim()).filter(x=>x&&!/^LA BOCCIATA\s*·\s*RUBRICA DEL DIRETTORE$/i.test(x));
  const sources=blocks.findIndex(x=>/^##\s+Fonti\b/i.test(x));
  return {main:sources<0?blocks:blocks.slice(0,sources),sources:sources<0?[]:blocks.slice(sources)};
}
function inferredQuote(body:string) {
  const last=bocciataParts(body).main.at(-1)??"";
  return /^\*\*[^\n]+\*\*$/.test(last)&&last.length<=604?last.slice(2,-2):"";
}
const enc = new TextEncoder();
const esc = (v: unknown) => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));
const field = (form: FormData, key: string, limit: number) => {
  const value = form.get(key);
  if (typeof value !== "string") return "";
  if (value.length > limit) throw new Error("Campo troppo lungo: " + key);
  return value.trim();
};
const hex = (bytes: ArrayBuffer) => Array.from(new Uint8Array(bytes), x => x.toString(16).padStart(2, "0")).join("");
const random = () => hex(crypto.getRandomValues(new Uint8Array(24)).buffer as ArrayBuffer);
const hash = (value: string) => crypto.subtle.digest("SHA-256", enc.encode(value));
function equal(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i=0; i<a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
function secret() { const key = process.env.ONIRIXA_ADMIN_KEY || ""; return key.length >= 32 ? key : ""; }
// Vercel Functions can supply the rotating OIDC token via the request context.
// The Blob SDK authenticates every private operation; do not require a static env token.
function storageReady() { return Boolean(process.env.BLOB_STORE_ID); }
function adminReady() { return Boolean(secret() && storageReady()); }
async function signature(payload: string) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, enc.encode("onirixa-admin-v1:" + payload)));
}
async function validSession(request: Request) {
  if (!adminReady()) return false;
  const value = (request.headers.get("cookie") || "").split(";").map(s=>s.trim()).find(s=>s.startsWith(COOKIE+"="))?.slice(COOKIE.length+1);
  if (!value || !/^\d{13}\.[a-f0-9]{48}\.[a-f0-9]{64}$/.test(value)) return false;
  const [expires, nonce, mac] = value.split(".");
  const expiry = Number(expires);
  if (expiry <= Date.now() || expiry > Date.now()+3600_000) return false;
  return equal(mac, await signature(expires+"."+nonce));
}
async function newCookie() {
  const payload = (Date.now()+3600_000)+"."+random();
  return COOKIE+"="+payload+"."+await signature(payload)+"; Path=/admin; Max-Age=3600; HttpOnly; Secure; SameSite=Strict";
}
const clearCookie = COOKIE+"=; Path=/admin; Max-Age=0; HttpOnly; Secure; SameSite=Strict";
const commonHeaders = {"Referrer-Policy":"no-referrer", "X-Content-Type-Options":"nosniff", "X-Frame-Options":"DENY", "Permissions-Policy":"camera=(), microphone=(), geolocation=()"};
const privateHeaders = {...commonHeaders, "Referrer-Policy":"same-origin", "Cache-Control":"private, no-store, max-age=0", "Vercel-CDN-Cache-Control":"no-store", "X-Robots-Tag":"noindex, nofollow"};
function redirect(path: string, cookie?: string) {
  return new Response(null, {status:303,headers:{...privateHeaders,Location:path,...(cookie?{"Set-Cookie":cookie}:{})}});
}
function safeOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  // Require a genuine same-origin browser submission. Account for the custom domain
  // when the hosting proxy supplies an internal request URL. Never accept null origins.
  if (!origin || origin === "null" || (fetchSite && fetchSite !== "same-origin")) return false;
  return origin === new URL(request.url).origin || origin === "https://www.onirixa.it" || origin === "https://onirixa.it";
}
async function limitedForm(request: Request) {
  const type = request.headers.get("content-type") || "";
  const length = Number(request.headers.get("content-length"));
  if ((request.headers.has("content-length") && (!Number.isFinite(length) || length < 1 || length > MAX_FORM)) || !/^(application\/x-www-form-urlencoded|multipart\/form-data)/i.test(type)) throw new Error("Richiesta non valida o troppo grande.");
  // Read incrementally and enforce a limit even if the Content-Length is inaccurate.
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Richiesta vuota.");
  const parts: Uint8Array[] = [];
  let size = 0;
  while (true) { const result = await reader.read(); if(result.done) break; size+=result.value.byteLength; if(size>MAX_FORM){await reader.cancel(); throw new Error("Richiesta troppo grande.");} parts.push(result.value); }
  const bytes = new Uint8Array(size); let off=0; for(const part of parts){bytes.set(part,off);off+=part.byteLength;}
  return new Response(bytes,{headers:{"content-type":type}}).formData();
}
async function readState(): Promise<{state:State;etag?:string;imported:number}> {
  const result = await get(STORE,{access:"private",useCache:false,abortSignal:AbortSignal.timeout(8000)});
  if(!result) return mergeLegacy({version:1,articles:[]});
  if(result.statusCode!==200 || !result.stream) throw new Error("Archivio non leggibile.");
  const state = await new Response(result.stream).json() as State;
  if(state.version!==1 || !Array.isArray(state.articles)) throw new Error("Archivio non valido.");
  return {...mergeLegacy(state),etag:result.blob.etag};
}
type SaveFailureCode = "validation" | "conflict" | "archive-auth" | "archive-limit" | "archive-unavailable" | "archive-write" | "unexpected";
class ArchiveWriteFailure extends Error { constructor(readonly code:SaveFailureCode) { super(code); } }
function archiveFailure(error:unknown):SaveFailureCode {
  const name=error instanceof Error?error.name:"";
  const message=error instanceof Error?error.message:"";
  // Classify only. Never log the exception message, credentials, request data, or blob URL.
  if(/PreconditionFailed|Conflict/i.test(name)||/precondition failed|etag mismatch|if-match.*mismatch/i.test(message))return "conflict";
  if(/Access|Unauthorized|Forbidden/i.test(name)||/unauthorized|forbidden|read.only|permission|access denied|token.*invalid/i.test(message))return "archive-auth";
  if(/Quota|Limit|TooLarge/i.test(name)||/quota|storage limit/i.test(message))return "archive-limit";
  if(/Timeout|Abort|ServiceNotAvailable|TooManyRequests/i.test(name)||/temporarily unavailable|timed? out|rate limit/i.test(message))return "archive-unavailable";
  return "archive-write";
}
function saveFailure(error:unknown):SaveFailureCode {
  if(error instanceof ArchiveWriteFailure)return error.code;
  if(error instanceof Error){
    if(error.message.startsWith("L’articolo è stato modificato"))return "conflict";
    if(/^(Campo troppo lungo: |Compila tutti i campi obbligatori.|Azione non valida.|Imposta una data di pubblicazione futura.|Per programmare un articolo già pubblicato|Limite archivio raggiunto.|La foto deve essere|Aggiungi una descrizione accessibile|Formato foto non valido.|JPEG non valido.|JPEG incompleto.)/.test(error.message))return "validation";
    if(error.message.startsWith("Archivio al limite"))return "archive-limit";
  }
  return "unexpected";
}
const saveMessages:Record<SaveFailureCode,string>={validation:"Controlla i campi obbligatori, i limiti di lunghezza, la data o la fotografia.",conflict:"L’archivio è cambiato durante il salvataggio. Copia il testo e ricarica il pannello prima di riprovare.","archive-auth":"L’archivio privato non ha autorizzato la scrittura.","archive-limit":"Limite dell’archivio raggiunto.","archive-unavailable":"Archivio privato temporaneamente non disponibile. Riprova.","archive-write":"Scrittura nell’archivio privato non riuscita.",unexpected:"Errore interno del salvataggio. Riprova o contatta l’amministratore."};
// For mutations, pair the consistent private read with authoritative metadata.
// A stable ETag before and after the read prevents pairing stale content with a newer version.
async function archiveMetadata():Promise<string|undefined> {
  try { const metadata=await head(STORE,{abortSignal:AbortSignal.timeout(8000)}); if(!metadata.etag)throw new ArchiveWriteFailure("archive-write"); return metadata.etag; }
  catch(error) { if(error instanceof BlobNotFoundError)return undefined; if(error instanceof ArchiveWriteFailure)throw error; throw new ArchiveWriteFailure(archiveFailure(error)); }
}
async function readStateForWrite():Promise<{state:State;etag?:string;imported:number}> {
  const before=await archiveMetadata();
  const loaded=await readState();
  const after=await archiveMetadata();
  if(before!==after || Boolean(after)!==Boolean(loaded.etag))throw new ArchiveWriteFailure("conflict");
  // Use the canonical metadata ETag for the conditional upload, not a transport ETag.
  if(after && after!==loaded.etag)console.info("CMS transport ETag differs from stable archive metadata");
  return {...loaded,etag:after};
}
async function saveState(state:State,etag?:string) {
  const json=JSON.stringify(state);
  if(enc.encode(json).byteLength>2_500_000) throw new Error("Archivio al limite: contattare l'amministratore.");
  try { await put(STORE,json,{access:"private",contentType:"application/json",addRandomSuffix:false,allowOverwrite:!!etag,...(etag?{ifMatch:etag}:{}),abortSignal:AbortSignal.timeout(12000)}); }
  catch(error) { const code=archiveFailure(error); console.error("CMS archive write failed",code); throw new ArchiveWriteFailure(code); }
}
function slugFor(title:string) { return title.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,95).replace(/-$/g,"") || "articolo"; }
function publicArticles(state:State) { return state.articles.filter(a=>a.live && Date.parse(a.live.publishAt)<=Date.now()).sort((a,b)=>b.live!.publishAt.localeCompare(a.live!.publishAt)); }
const pathFor=(a:Article)=> (legacyEntry(a)?"/articolo/":"/articolo/cms/")+a.slug;
function publicMeta(a:Article):PublicArticle {const v=a.live!; const original=legacyEntry(a)&&!a.legacyOverride?baselineCatalog.find(x=>x.slug===a.slug):undefined; if(original)return original; return {slug:a.slug,href:pathFor(a),title:v.title,excerpt:displayExcerpt(v),author:v.author,category:editorialLabel(a,v),publishedAt:legacyEntry(a)?v.publishAt.slice(0,10):v.publishAt,cover:v.cover?pathFor(a)+"/cover":undefined,coverAlt:v.coverAlt,dossierIds:validDossiers(v.dossiers??(legacyEntry(a)?dossierIds(a.slug):[]))};}
export async function publishedCatalog():Promise<PublicArticle[]> {if(!storageReady())return baselineCatalog;try{const {state}=await readState();return publicArticles(state).map(publicMeta);}catch{return baselineCatalog;}}
const inputStyle="field";
const styles = '@font-face{font-family:Libre Baskerville;src:url(/fonts/libre-baskerville.ttf) format("truetype");font-weight:400 700;font-display:swap}@font-face{font-family:IBM Plex Sans;src:url(/fonts/ibm-plex-sans.ttf) format("truetype");font-weight:100 700;font-display:swap}*{box-sizing:border-box}body{margin:0;background:#f8f8f8;color:#242424;font:16px/1.6 "IBM Plex Sans",Arial,sans-serif}a{color:inherit;text-underline-offset:4px}header{border-bottom:1px solid #ccc;padding:20px max(5vw,16px);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}header a{text-decoration:none}header strong{font:700 29px "Libre Baskerville",Georgia,serif}header strong i{color:#991b26;font-style:normal}main{max-width:1130px;margin:auto;padding:40px 22px 85px}main.article{max-width:760px;padding-top:60px}h1,h2,h3{font-family:"Libre Baskerville",Georgia,serif;line-height:1.28;margin:0 0 16px}h1{font-size:clamp(2rem,4vw,3.8rem)}h2{font-size:1.55rem}h3{font-size:1.15rem}p{margin:0 0 14px}small,.muted{color:#666;font-size:13px}.eyebrow{font-size:11px;text-transform:uppercase;letter-spacing:1.7px;font-weight:600;color:#991b26}.layout{display:grid;grid-template-columns:minmax(230px,1fr) minmax(0,2.4fr);gap:30px;margin-top:30px}.panel{padding:24px;border:1px solid #ccc;background:white}.list{list-style:none;padding:0;margin:16px 0}.list li{padding:13px 0;border-top:1px solid #ddd}.list a{text-decoration:none;display:block;font-weight:600}.field{width:100%;border:1px solid #bbb;padding:12px;font:inherit;background:#fdfdfd;color:#232323;border-radius:2px}.field:focus{outline:2px solid #991b26;outline-offset:2px}label{display:block;font-size:13px;font-weight:600;margin:15px 0 6px}textarea{resize:vertical;min-height:110px}textarea.body{min-height:360px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px;align-items:center}.button,button{display:inline-block;padding:11px 16px;border:1px solid #333;background:#fff;color:#222;font:600 14px "IBM Plex Sans",Arial,sans-serif;cursor:pointer;text-decoration:none;border-radius:2px}.primary{background:#991b26;color:white;border-color:#991b26}.alert{border-left:3px solid #991b26;padding:12px 15px;background:#fff0f0;margin-bottom:20px}.tag{display:inline-block;font-size:11px;border:1px solid #aaa;padding:1px 7px;margin-top:3px}.login{max-width:520px;margin:40px auto}.cover{width:100%;height:auto;max-height:520px;object-fit:contain;display:block;background:#eee}.article p.body-text{font-size:18px;line-height:1.85;margin:0 0 1.3em;overflow-wrap:anywhere}.article h2{margin-top:42px}.article .deck{font-size:20px;color:#555;margin:28px 0}.article figure{margin:30px 0}.article figcaption{font-size:12px;color:#666;margin-top:7px}footer{border-top:1px solid #ccc;padding:35px 20px;text-align:center;font-size:12px}footer a{margin:0 8px}button:hover,.button:hover{opacity:.83}@media(max-width:750px){.layout{grid-template-columns:1fr}.grid{grid-template-columns:1fr}.panel{padding:18px}main{padding-top:27px}header strong{font-size:23px}}main.cms-article{max-width:48rem;padding-inline:32px}.cms-article>h1{font-size:clamp(2.5rem,7vw,4.6rem);line-height:1.08;text-wrap:balance;margin:20px 0 0}.cms-article>.eyebrow{font-weight:400;letter-spacing:.025em;line-height:1.5;color:#666;margin-bottom:0}.cms-article>.deck{font-size:20px;line-height:1.625;margin:28px 0 0}.cms-article>p.muted{font-size:12px;line-height:1.333333;margin:24px 0 0}.cms-article>article{max-width:42rem;margin-inline:auto;font-family:"Libre Baskerville",Georgia,serif;font-size:18px;line-height:1.85}.cms-article>article p.body-text{font-size:inherit;margin:0 0 24px}.cms-article>article h2{font-size:30px;line-height:1.25;margin:48px 0 20px;border-top:1px solid #ccc;padding-top:32px}.cms-article>article p.body-text:first-child::first-letter{float:left;margin:4px 8px 0 0;font-size:54px;font-weight:700;line-height:.85}.cms-article>article li{overflow-wrap:anywhere}.cms-article>figcaption,.cms-article figure figcaption{font-size:12px;line-height:1.333333;margin-top:12px}@media(max-width:639px){main.cms-article{padding-inline:20px}.cms-article>.deck{font-size:18px}.cms-article>article{font-size:17px}.cms-article>article h2{font-size:26px}}';
const bocciataStyles = 'main.cms-bocciata{max-width:48rem;padding:0 32px 96px}.bocciata-home{padding:20px 0;border-bottom:1px solid #ccc;font-size:10px;letter-spacing:.025em;text-transform:uppercase;color:#666}.bocciata-home a,.bocciata-signature a{text-decoration:none}.bocciata-head{padding-top:80px}.bocciata-name{font:700 30px/1.3 "Libre Baskerville",Georgia,serif;margin:0}.bocciata-meta{font-size:11px;text-transform:uppercase;letter-spacing:.025em;color:#666;margin:16px 0 0}.bocciata-head h1{font-size:clamp(2.5rem,7vw,4.6rem);line-height:1.08;text-wrap:balance;margin:20px 0 0}.bocciata-head .deck{font-size:20px;line-height:1.625;margin:28px 0 0}.bocciata-text{display:flow-root;max-width:42rem;margin:48px auto 0;font:18px/1.85 "Libre Baskerville",Georgia,serif}.bocciata-text p.body-text{font-size:inherit;margin:0 0 24px}.bocciata-text figure{float:left;width:176px;margin:0 20px 8px 0}.bocciata-text img{display:block;width:100%;height:auto}.bocciata-text figcaption{font-size:11px;line-height:1.4;margin-top:8px;overflow-wrap:anywhere}.bocciata-text h2{font-size:26px;margin:36px 0 18px}.bocciata-text li{overflow-wrap:anywhere}.bocciata-quote{max-width:42rem;margin:56px auto 0;border-left:2px solid currentColor;padding-left:20px;font:700 22px/1.45 "Libre Baskerville",Georgia,serif;overflow-wrap:anywhere}.bocciata-signature{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:56px;border-top:1px solid currentColor;padding-top:20px;font-size:10px;text-transform:uppercase;letter-spacing:.025em;color:#666}@media(max-width:639px){main.cms-bocciata{padding-inline:20px}.bocciata-head{padding-top:48px}.bocciata-name{font-size:24px}.bocciata-head .deck{font-size:18px}.bocciata-text{font-size:17px}.bocciata-text figure{width:128px}}';
function html(title:string,body:string,options:{private?:boolean;status?:number;nonce?:string;description?:string;canonical?:string;seo?:ReturnType<typeof articleSeo>}={}) {
  const privatePage=options.private!==false; const status=options.status??200;
  const meta=privatePage?'<meta name="robots" content="noindex,nofollow">':options.seo?seoHead(options.seo):'<meta name="description" content="'+esc(options.description)+'"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(options.description)+'">'+(options.canonical?'<link rel="canonical" href="https://www.onirixa.it'+esc(options.canonical)+'">':'');
  const csp="default-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'; style-src 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; script-src "+(options.nonce?"'nonce-"+options.nonce+"'":"'none'");
  return new Response('<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="referrer" content="'+(privatePage?"same-origin":"no-referrer")+'"><title>'+esc(title)+'</title>'+meta+'<style>'+styles+bocciataStyles+'</style></head><body>'+body+'</body></html>',{status,headers:{...(privatePage?privateHeaders:commonHeaders),"Content-Type":"text/html; charset=utf-8","Content-Security-Policy":csp,...(!privatePage?{"Cache-Control":"public, max-age=0, s-maxage=30"}:{})}});
}
const header='<header><a href="/"><strong>ONIRIXA<i>.</i></strong></a><span class="eyebrow">Area editoriale riservata</span><a href="/">Vedi il sito ↗</a></header>';
const footer='<footer><a href="/">Homepage</a><a href="/redazione">Redazione</a><a href="/trasparenza">Trasparenza editoriale</a><a href="/trasparenza#rettifiche">Rettifiche e segnalazioni</a><a href="/privacy">Privacy</a></footer>';
function login(message="",status=200) { return html("Accesso redazione — ONIRIXA",header+'<main><section class="panel login"><p class="eyebrow">Accesso riservato</p><h1>Redazione</h1><p>Accedi con la chiave privata del CMS.</p>'+(message?'<p role="alert" class="alert">'+esc(message)+'</p>':'')+'<form method="post" action="/admin/login"><label for="key">Chiave di accesso</label><input id="key" class="field" type="password" name="key" required maxlength="512" autocomplete="current-password"><div class="actions"><button class="primary">Accedi</button></div></form><p class="muted" style="margin-top:18px">Sessione tecnica di durata massima un’ora. Nessun servizio di tracciamento.</p></section></main>'+footer,{status}); }
function disabled() {return html("CMS non attivo — ONIRIXA",header+'<main><section class="panel login"><h1>Area riservata</h1><p>Il pannello non è ancora attivato. Lo spazio privato e la chiave di accesso devono essere configurati dal titolare.</p><a class="button" href="/">Torna al sito</a></section></main>'+footer,{status:503});}
function statusFor(a:Article){return !a.live?"Bozza":Date.parse(a.live.publishAt)>Date.now()?"Programmata":"Pubblicata";}
const script = "const form=document.getElementById(\"editor\");if(form){let busy=false;form.addEventListener(\"submit\",async e=>{e.preventDefault();if(busy)return;busy=true;const button=e.submitter;const output=document.getElementById(\"save-status\");try{output.textContent=\"Salvataggio…\";const data=new FormData(form);data.set(\"intent\",button.value);const datetime=document.getElementById(\"schedule-local\");data.set(\"publishAt\",datetime.value?new Date(datetime.value).toISOString():\"\");const fileInput=document.getElementById(\"cover\");if(fileInput.files.length){output.textContent=\"Preparazione della fotografia…\";const file=fileInput.files[0];if(file.size>12000000)throw Error(\"Immagine troppo grande\");const img=await createImageBitmap(file);const ratio=Math.min(1,1600/Math.max(img.width,img.height));const canvas=document.createElement(\"canvas\");canvas.width=Math.max(1,Math.round(img.width*ratio));canvas.height=Math.max(1,Math.round(img.height*ratio));const ctx=canvas.getContext(\"2d\");ctx.fillStyle=\"#fff\";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);img.close();const blob=await new Promise(r=>canvas.toBlob(r,\"image/jpeg\",0.84));if(!blob||blob.size>1800000)throw Error(\"Immagine troppo grande\");data.set(\"cover\",new File([blob],\"copertina.jpg\",{type:\"image/jpeg\"}));}else{data.delete(\"cover\");}const response=await fetch(form.action,{method:\"POST\",body:data,credentials:\"same-origin\"});if(response.ok&&response.redirected&&new URL(response.url).origin===location.origin){location.assign(response.url);return;}output.textContent=response.status===401?\"Sessione scaduta. Copia il testo prima di rientrare.\":response.headers.get(\"X-Onirixa-Save-Error\")==\"1\"?(await response.text())+\" Il testo resta nel modulo.\":\"Salvataggio non riuscito. Il testo resta nel modulo.\";}catch{output.textContent=\"Salvataggio non riuscito: il testo resta nel modulo. Riprova.\";}finally{busy=false;}});}";
function dashboard(state:State,selected?:Article,message="",status=200) {
  const nonce=random(), draft=selected?.draft;
  const items=[...state.articles].sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)).map(a=>'<li><a href="/admin?edit='+esc(a.id)+'">'+esc(a.draft.title)+'</a><span class="tag">'+statusFor(a)+'</span>'+(a.live&&Date.parse(a.live.publishAt)<=Date.now()?' · <a style="display:inline;font-size:12px;text-decoration:underline" href="'+pathFor(a)+'" target="_blank" rel="noreferrer">Apri</a>':'')+'</li>').join("");
  const val=(name:keyof ArticleVersion)=>esc(draft?.[name]??"");
  const format=formatFor(selected,draft);
  const formatFields='<label for="format">Formato grafico</label><select class="field" id="format" name="format"><option value="standard"'+(format==="standard"?' selected':'')+'>Articolo standard</option><option value="bocciata"'+(format==="bocciata"?' selected':'')+'>La bocciata — Rubrica del direttore</option></select><p class="muted">La bocciata usa la sezione Opinioni e la sua illustrazione originale se non scegli un’altra copertina.</p><label for="pullQuote">Frase finale in evidenza (solo La bocciata, facoltativa)</label><textarea class="field" id="pullQuote" name="pullQuote" maxlength="600" style="min-height:70px">'+esc(draft?.pullQuote??(format==="bocciata"?inferredQuote(draft?.body??""):""))+'</textarea>';
  const selectedDossiers=validDossiers(draft?.dossiers??(selected&&legacyEntry(selected)?dossierIds(selected.slug):[]));
  const dossierFields='<fieldset style="border:1px solid #ccc;padding:12px;margin:18px 0"><legend class="muted">Dossier editoriali</legend>'+dossiers.map(d=>'<label style="margin:7px 0;font-weight:400"><input type="checkbox" name="dossiers" value="'+d.id+'"'+(selectedDossiers.includes(d.id)?' checked':'')+'> '+esc(d.title)+'</label>').join("")+'<p class="muted">Seleziona uno o più dossier. Le modifiche appaiono solo quando pubblichi.</p></fieldset>';
  const select=sections.map(x=>'<option'+(x===draft?.category?' selected':'')+'>'+x+'</option>').join("");
  const reviewChecklist="<details open style=\"border:1px solid #ccc;padding:12px;margin:18px 0\"><summary style=\"font-weight:600;cursor:pointer\">Checklist prima di pubblicare</summary><p class=\"muted\">Controlli interni: le spunte sono promemoria temporanei, non vengono trasmesse né salvate con l’articolo.</p><label style=\"margin:7px 0;font-weight:400\"><input type=\"checkbox\" autocomplete=\"off\"> Ho ricontrollato fatti, date, cifre, citazioni e fonti; ho distinto fatti, opinioni e testimonianze.</label><label style=\"margin:7px 0;font-weight:400\"><input type=\"checkbox\" autocomplete=\"off\"> Ho corroborato le accuse rilevanti e cercato, ove pertinente, la posizione delle persone coinvolte; non attribuisco responsabilità non accertate.</label><label style=\"margin:7px 0;font-weight:400\"><input type=\"checkbox\" autocomplete=\"off\"> Ho verificato la necessità di nomi e dettagli personali, concordato attribuzioni ove opportuno e tutelato minori, persone vulnerabili e fonti.</label><label style=\"margin:7px 0;font-weight:400\"><input type=\"checkbox\" autocomplete=\"off\"> Ho verificato provenienza, licenza, autorizzazioni, crediti e descrizione accessibile di ogni immagine; nessun materiale riservato è in allegati pubblici.</label><label style=\"margin:7px 0;font-weight:400\"><input type=\"checkbox\" autocomplete=\"off\"> Ho ricontrollato titolo, sommario e testo finale, eventuale uso di IA e conflitti di interesse, e ho conservato solo le prove necessarie in uno spazio privato protetto.</label><p class=\"muted\">Se un controllo non è concluso, salva la bozza. In caso di errore dopo la pubblicazione, valuta rettifica o aggiornamento riconoscibile. Non caricare fonti riservate, dati personali non essenziali o documenti di identità nel CMS. <a href=\"/trasparenza#codice-etico\" target=\"_blank\" rel=\"noreferrer\" style=\"text-decoration:underline\">Consulta i principi editoriali</a>.</p></details>";
  const panel='<h2>'+(selected?'Modifica articolo':'Nuovo articolo')+'</h2><p class="muted">Le bozze rimangono private. Salvare una bozza non modifica l’articolo già pubblicato.</p><form id="editor" method="post" action="/admin/save" enctype="multipart/form-data"><input type="hidden" name="id" value="'+esc(selected?.id)+'"><input type="hidden" name="updatedAt" value="'+esc(selected?.updatedAt)+'"><label for="title">Titolo</label><input id="title" name="title" class="'+inputStyle+'" maxlength="180" required value="'+val("title")+'"><div class="grid"><div><label for="author">Autore</label><input id="author" name="author" class="field" maxlength="100" '+(selected&&legacyEntry(selected)?'':'required')+' value="'+val("author")+'"></div><div><label for="category">Sezione</label><select class="field" id="category" name="category">'+select+'</select></div></div>'+formatFields+dossierFields+'<label for="excerpt">Sommario</label><textarea class="field" name="excerpt" id="excerpt" maxlength="650" required>'+val("excerpt")+'</textarea><label for="body">Testo dell’articolo</label><textarea class="field body" name="body" id="body" maxlength="60000" required placeholder="Paragrafi separati da una riga vuota. ## Titolo, **grassetto**, [testo](https://link).">'+val("body")+'</textarea><label for="cover">Fotografia di copertina (facoltativa)</label>'+(draft?.cover?'<img class="cover" style="max-height:210px" src="/admin/cover?id='+esc(selected?.id)+'" alt="Copertina della bozza"><label><input type="checkbox" name="removeCover" value="1"> Rimuovi copertina dalla bozza</label>':'')+'<input class="field" type="file" id="cover" name="cover" accept="image/jpeg,image/png"><p class="muted" id="upload-status" role="status">La fotografia viene ridimensionata e ricodificata prima dell’invio. Usa solo immagini autorizzate.</p><label for="coverAlt">Descrizione accessibile della fotografia</label><input class="field" id="coverAlt" name="coverAlt" maxlength="250" value="'+val("coverAlt")+'"><label for="coverCredit">Credito / didascalia</label><input class="field" id="coverCredit" name="coverCredit" maxlength="800" value="'+val("coverCredit")+'"><label for="schedule-local">Programma data e ora (fuso orario del dispositivo)</label><input class="field" id="schedule-local" type="datetime-local"><input type="hidden" id="schedule-utc" name="publishAt">'+reviewChecklist+'<div class="actions"><button name="intent" value="draft">Salva bozza</button><button name="intent" value="publish" class="primary">Pubblica ora</button><button name="intent" value="schedule">Programma</button></div><p id="save-status" role="status" class="muted" style="margin-top:12px"></p></form>'+(selected?.live&&!legacyEntry(selected)?'<form method="post" action="/admin/unpublish" class="actions"><input type="hidden" name="id" value="'+esc(selected.id)+'"><input type="hidden" name="updatedAt" value="'+esc(selected.updatedAt)+'"><button>Ritira dalla pubblicazione</button></form>':'');
  return html("Pannello redazione — ONIRIXA",header+'<main><div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:start"><div><p class="eyebrow">CMS</p><h1>Pannello redazione</h1><p class="muted">Scrivi, salva e pubblica senza modificare il codice.</p></div><form method="post" action="/admin/logout"><button>Esci</button></form></div>'+(message?'<p role="status" class="alert">'+esc(message)+'</p>':'')+'<div class="layout"><aside class="panel"><h2>Articoli</h2><a href="/admin" class="button primary">+ Nuovo articolo</a><ul class="list">'+(items||'<li class="muted">Nessun articolo nel nuovo CMS.</li>')+'</ul><p class="muted">Gli articoli storici sono inclusi e modificabili. Le versioni originali restano online finché non pubblichi le modifiche; mantengono lo stesso indirizzo. Per il ritiro definitivo di un articolo storico richiedi anche la rimozione della copia pubblica originale.</p></aside><section class="panel">'+panel+'</section></div></main>'+footer+'<script nonce="'+nonce+'">'+script+'</script>',{status,nonce});
}
// Drop every APPn and COM marker (including metadata between JPEG scans).
function cleanJpeg(data:Uint8Array) {
  if(data.length<10||data[0]!==255||data[1]!==216) throw new Error("Formato foto non valido.");
  const parts:Uint8Array[]=[data.subarray(0,2)]; let p=2,sof=false,ended=false;
  while(p<data.length) {
    const start=p; if(data[p++]!==255) throw new Error("JPEG non valido."); while(data[p]===255)p++;
    const marker=data[p++]; if(marker===217){parts.push(data.subarray(start,p));ended=true;break;}
    if(p+2>data.length||marker===0||marker===216||(marker>=208&&marker<=215))throw new Error("JPEG non valido.");
    const len=(data[p]<<8)|data[p+1]; if(len<2||p+len>data.length)throw new Error("JPEG incompleto.");
    p+=len; if(marker>=192&&marker<=207&&![196,200,204].includes(marker))sof=true;
    if(!(marker>=224&&marker<=239)&&marker!==254)parts.push(data.subarray(start,p));
    if(marker===218){const scan=p;while(p<data.length){if(data[p]!==255){p++;continue;}const mark=p;while(data[p]===255)p++;const next=data[p];if(next===0||(next>=208&&next<=215)){p++;continue;}p=mark;break;}parts.push(data.subarray(scan,p));}
  }
  if(!ended||!sof)throw new Error("JPEG incompleto.");const size=parts.reduce((n,a)=>n+a.length,0);const out=new Uint8Array(size);let offset=0;for(const part of parts){out.set(part,offset);offset+=part.length;}return out;
}
async function onSave(form:FormData) {
  const {state,etag}=await readStateForWrite(); const id=field(form,"id",50); let a=state.articles.find(x=>x.id===id);
  if(id&&(!a||a.updatedAt!==field(form,"updatedAt",50)))throw new Error("L’articolo è stato modificato. Ricarica il pannello prima di salvare.");
  const title=field(form,"title",180),author=field(form,"author",100),requestedCategory=field(form,"category",30) as Section,rawExcerpt=field(form,"excerpt",650),body=field(form,"body",60000);
  let coverAlt=field(form,"coverAlt",250),coverCredit=field(form,"coverCredit",800);
  const requestedFormat=field(form,"format",20);
  if(requestedFormat&&!["standard","bocciata"].includes(requestedFormat))throw new Error("Compila tutti i campi obbligatori.");
  const format:ArticleFormat=requestedFormat==="bocciata"?"bocciata":requestedFormat==="standard"?"standard":formatFor(a,a?.draft);
  const category:Section=format==="bocciata"?"Opinioni":requestedCategory;
  const excerpt=format==="bocciata"?rawExcerpt.replace(bocciataPrefix,""):rawExcerpt;
  const pullQuote=format==="bocciata"?(form.has("pullQuote")?field(form,"pullQuote",600):a?.draft.pullQuote??inferredQuote(body)):undefined;
  if(!title||(!author&&!(a&&legacyEntry(a)))||!excerpt||!body||!sections.includes(category))throw new Error("Compila tutti i campi obbligatori.");
  const intent=field(form,"intent",20);if(!["draft","publish","schedule"].includes(intent))throw new Error("Azione non valida.");
  let publishAt:string|undefined;if(intent==="publish")publishAt=a?.live&&Date.parse(a.live.publishAt)<=Date.now()?a.live.publishAt:new Date().toISOString();
  if(intent==="schedule"){const date=Date.parse(field(form,"publishAt",40));if(!Number.isFinite(date)||date<=Date.now())throw new Error("Imposta una data di pubblicazione futura.");publishAt=new Date(date).toISOString();if(a?.live&&Date.parse(a.live.publishAt)<=Date.now())throw new Error("Per programmare un articolo già pubblicato, ritiralo prima dalla pubblicazione.");}
  if(!a){if(state.articles.length>=250)throw new Error("Limite archivio raggiunto.");const newId=crypto.randomUUID();let slug=slugFor(title);if(state.articles.some(x=>x.slug===slug))slug+="-"+newId.slice(0,8);a={id:newId,slug,updatedAt:"",draft:{title,author,category,excerpt,body,coverAlt,coverCredit}}; state.articles.push(a);}
  let cover=form.get("removeCover")==="1"?undefined:a.draft.cover;const file=form.get("cover");
  if(file && typeof file !== "string" && file.size){if(file.size>MAX_COVER||file.type!=="image/jpeg")throw new Error("La foto deve essere ricodificata in JPEG e inferiore a 1,8 MB.");if(!coverAlt)throw new Error("Aggiungi una descrizione accessibile della foto.");const bytes=cleanJpeg(new Uint8Array(await file.arrayBuffer()));const pathname="onirixa-cms/media/"+crypto.randomUUID()+".jpg";await put(pathname,new Blob([bytes as BlobPart],{type:"image/jpeg"}),{access:"private",contentType:"image/jpeg",addRandomSuffix:false,allowOverwrite:false,abortSignal:AbortSignal.timeout(12000)});cover=pathname;}
  if(format==="bocciata"&&!cover){cover="legacy:la-bocciata";coverAlt=bocciataAlt;coverCredit="";}
  if(cover&&!coverAlt)throw new Error("Aggiungi una descrizione accessibile della foto.");a.draft={title,author,category,excerpt,body,cover,coverAlt,coverCredit,format,pullQuote,dossiers:validDossiers(form.getAll("dossiers"))};a.updatedAt=new Date().toISOString();if(publishAt){a.live={...a.draft,publishAt};if(legacyEntry(a))a.legacyOverride=true;}await saveState(state,etag);return a;
}
function inlineMarkup(text:string) {
  const plain=(s:string)=>esc(s).replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>").replace(/\*([^*\n]+)\*/g,"<em>$1</em>");
  const pattern=/\[([^\]\n]+)\]\((https:\/\/[^\s)]+|\/articolo\/[a-z0-9-]+)\)/g;
  let html="",at=0; for(const m of text.matchAll(pattern)){const i=m.index!;html+=plain(text.slice(at,i));const href=m[2];html+='<a href="'+esc(href)+'"'+(href.startsWith("https://")?' target="_blank" rel="noopener noreferrer"':'')+'>'+plain(m[1])+'</a>';at=i+m[0].length;}return html+plain(text.slice(at));
}
function richBody(body:string) { return body.split(/\n\s*\n/).filter(Boolean).map(block=>{if(block.startsWith("## "))return '<h2>'+inlineMarkup(block.slice(3).trim())+'</h2>';if(block.startsWith("> "))return '<blockquote style="border-left:2px solid currentColor;padding-left:16px;margin:24px 0">'+inlineMarkup(block.slice(2)).replace(/\n/g,"<br>")+'</blockquote>';const lines=block.split("\n");if(lines.every(l=>/^- /.test(l)))return '<ul>'+lines.map(l=>'<li>'+inlineMarkup(l.slice(2))+'</li>').join("")+'</ul>';if(lines.every(l=>/^\d+\. /.test(l)))return '<ol>'+lines.map(l=>'<li>'+inlineMarkup(l.replace(/^\d+\. /,""))+'</li>').join("")+'</ol>';return '<p class="body-text">'+inlineMarkup(block).replace(/\n/g,"<br>")+'</p>';}).join(""); }
function bocciataPage(a:Article) {
  const v=a.live!, parts=bocciataParts(v.body), quote=v.pullQuote??inferredQuote(v.body);
  const main=parts.main.filter((block,i)=>!(i===parts.main.length-1&&quote&&block==="**"+quote+"**"));
  const minutes=Math.max(1,Math.ceil(parts.main.join(" ").split(/\s+/).filter(Boolean).length/200));
  const date=new Intl.DateTimeFormat("it-IT",{dateStyle:"long",timeZone:"Europe/Rome"}).format(new Date(v.publishAt));
  const cover=v.cover?'<figure><img src="'+pathFor(a)+'/cover" alt="'+esc(v.coverAlt)+'">'+(v.coverCredit?'<figcaption>'+inlineMarkup(v.coverCredit)+'</figcaption>':'')+'</figure>':'';
  return html(v.title+" — ONIRIXA",'<header><a href="/"><strong>ONIRIXA<i>.</i></strong></a><nav><a href="/dossier">Dossier</a> · <a href="/#cerca">Cerca</a> · <a href="/redazione">Redazione</a></nav></header><main class="article cms-bocciata"><div class="bocciata-home"><a href="/">← Homepage</a></div><article><div class="bocciata-head"><p class="bocciata-name">La bocciata</p><p class="bocciata-meta">Rubrica del direttore · '+esc(date)+' · '+minutes+' min di lettura</p><h1>'+esc(v.title)+'</h1><p class="deck">'+esc(displayExcerpt(v))+'</p></div><div class="bocciata-text">'+cover+richBody(main.join("\n\n"))+'</div>'+(quote?'<blockquote class="bocciata-quote">'+inlineMarkup(quote)+'</blockquote>':'')+(parts.sources.length?'<div class="bocciata-text">'+richBody(parts.sources.join("\n\n"))+'</div>':'')+'<div class="bocciata-signature"><span>La bocciata · Rubrica del direttore</span><a href="/">Torna alla homepage →</a></div></article>'+articleDossierLinks(publicMeta(a).dossierIds)+'</main>'+footer,{private:false,seo:articleSeo(publicMeta(a))});
}
function articlePage(a:Article){const v=a.live!;if(v.format==="bocciata")return bocciataPage(a);const content=richBody(v.body);const date=new Intl.DateTimeFormat("it-IT",{dateStyle:"long",timeZone:"Europe/Rome"}).format(new Date(v.publishAt));return html(v.title+" — ONIRIXA",'<header><a href="/"><strong>ONIRIXA<i>.</i></strong></a><nav><a href="/dossier">Dossier</a> · <a href="/#cerca">Cerca</a> · <a href="/redazione">Redazione</a></nav></header><main class="article cms-article"><a href="/" class="muted">← HOMEPAGE</a><p class="eyebrow" style="margin-top:30px">'+esc(editorialLabel(a,v))+' · '+esc(date)+'</p><h1>'+esc(v.title)+'</h1><p class="deck">'+esc(v.excerpt)+'</p>'+(v.author?'<p class="muted">Di '+esc(v.author)+'</p>':'')+(v.cover?'<figure><img class="cover" src="'+pathFor(a)+'/cover" alt="'+esc(v.coverAlt)+'"><figcaption>'+inlineMarkup(v.coverCredit)+'</figcaption></figure>':'')+'<article style="margin-top:36px">'+content+'</article>'+articleDossierLinks(publicMeta(a).dossierIds)+'</main>'+footer,{private:false,seo:articleSeo(publicMeta(a))});}
async function coverResponse(pathname:string,priv:boolean){const asset=legacyCover(pathname);if(asset&&/^\/assets\/[a-zA-Z0-9_.-]+\.(jpg|jpeg|png|webp)$/.test(asset))return new Response(null,{status:302,headers:{...(priv?privateHeaders:commonHeaders),Location:asset}});if(!/^onirixa-cms\/media\/[a-f0-9-]{36}\.jpg$/.test(pathname))return new Response(null,{status:404});const result=await get(pathname,{access:"private",abortSignal:AbortSignal.timeout(8000)});if(!result||result.statusCode!==200||!result.stream)return new Response(null,{status:404});return new Response(result.stream,{headers:{...(priv?privateHeaders:commonHeaders),"Content-Type":"image/jpeg",...(!priv?{"Cache-Control":"public,max-age=0,s-maxage=30"}:{})}});}
export function isCmsPath(path:string){return path==="/admin"||path.startsWith("/admin/")||path==="/api/cms/articles"||path.startsWith("/articolo/cms/");}
export async function handleCmsRequest(request:Request):Promise<Response>{
  const url=new URL(request.url),path=url.pathname,method=request.method;
  const isAdmin=path==="/admin"||path.startsWith("/admin/");
  if(isAdmin){
    if(!adminReady())return disabled();
    if(method==="POST"&&!safeOrigin(request))return new Response("Richiesta non autorizzata",{status:403,headers:privateHeaders});
    try{
      if(path==="/admin/login"&&method==="POST"){
        const form=await limitedForm(request),key=field(form,"key",512);
        if(!equal(hex(await hash(key)),hex(await hash(secret())))){await new Promise(r=>setTimeout(r,350));return login("Chiave non valida.",401);}
        return redirect("/admin",await newCookie());
      }
      if(path==="/admin/logout"&&method==="POST")return redirect("/admin",clearCookie);
      if(!(await validSession(request)))return method==="GET"?login():new Response("Accesso richiesto",{status:401,headers:privateHeaders});
      if(path==="/admin"&&method==="GET"){let loaded=await readState();let message=url.searchParams.get("saved")==="1"?"Modifiche salvate.":"";if(loaded.imported){try{loaded=await readStateForWrite();if(loaded.imported){await saveState(loaded.state,loaded.etag);message="Archivio storico importato: "+loaded.imported+" articoli.";}}catch{loaded=await readState();if(loaded.imported)message="Articoli storici disponibili; consolidamento nell’archivio privato da riprovare.";}}const selected=loaded.state.articles.find(a=>a.id===url.searchParams.get("edit"));return dashboard(loaded.state,selected,message);}
      if(path==="/admin/cover"&&method==="GET"){const {state}=await readState();const selected=state.articles.find(a=>a.id===url.searchParams.get("id"));return selected?.draft.cover?coverResponse(selected.draft.cover,true):new Response(null,{status:404,headers:privateHeaders});}
      if(path==="/admin/save"&&method==="POST"){const form=await limitedForm(request);try{const a=await onSave(form);return redirect("/admin?edit="+a.id+"&saved=1");}catch(error){const code=saveFailure(error);console.error("CMS save failed",code);return new Response(saveMessages[code],{status:code==="validation"?400:code==="conflict"?409:503,headers:{...privateHeaders,"Content-Type":"text/plain; charset=utf-8","X-Onirixa-Save-Error":"1"}});}}
      if(path==="/admin/unpublish"&&method==="POST"){const form=await limitedForm(request);const {state,etag}=await readStateForWrite();const a=state.articles.find(x=>x.id===field(form,"id",50));if(!a||a.updatedAt!==field(form,"updatedAt",50))return dashboard(state,a,"Ricarica il pannello prima di modificare.",409);if(legacyEntry(a))return dashboard(state,a,"Per ritirare un articolo storico, occorre rimuovere anche la copia originale pubblica.",409);delete a.live;a.updatedAt=new Date().toISOString();await saveState(state,etag);return redirect("/admin?edit="+a.id+"&saved=1");}
      return new Response("Pagina non trovata",{status:404,headers:privateHeaders});
    }catch{return html("Errore — ONIRIXA",header+'<main><p>Operazione non riuscita. Riprova senza inserire dati riservati in servizi esterni.</p><a href="/admin">Torna al pannello</a></main>'+footer,{status:503});}
  }
  if(method!=="GET"&&method!=="HEAD")return new Response(null,{status:405,headers:commonHeaders});
  // A published-only projection. Neither drafts nor private Blob URLs are returned.
  if(path==="/api/cms/articles"){
    const headers={...commonHeaders,"Cache-Control":"public, max-age=0, s-maxage=30"};
    if(!storageReady())return Response.json([],{headers});
    try{const {state}=await readState();return Response.json(publicArticles(state).filter(a=>!legacyEntry(a)||a.legacyOverride).map(a=>{const v=a.live!;return {id:a.slug,title:v.title,author:displayAuthor(editorialLabel(a,v),v.author),category:editorialLabel(a,v),section:v.category.toLowerCase(),excerpt:displayExcerpt(v),publishedAt:v.publishAt.slice(0,10),date:new Intl.DateTimeFormat("it-IT",{dateStyle:"long",timeZone:"Europe/Rome"}).format(new Date(v.publishAt)),href:pathFor(a),cover:v.cover?pathFor(a)+"/cover":undefined,coverAlt:v.coverAlt};}),{headers});}catch{return Response.json([],{status:503,headers:{...commonHeaders,"Cache-Control":"no-store"}});}
  }
  if(!storageReady())return new Response("Articolo non trovato",{status:404,headers:commonHeaders});
  try{const match=path.match(/^\/articolo\/cms\/([a-z0-9-]{1,110})(\/cover)?$/);if(!match)return new Response(null,{status:404,headers:commonHeaders});const {state}=await readState();const a=publicArticles(state).find(x=>!legacyEntry(x)&&x.slug===match[1]);if(!a)return new Response("Articolo non trovato",{status:404,headers:commonHeaders});if(match[2])return a.live!.cover?coverResponse(a.live!.cover,false):new Response(null,{status:404,headers:commonHeaders});return articlePage(a);}catch{return new Response("Temporaneamente non disponibile",{status:503,headers:commonHeaders});}
}

// The original editorial routes continue to render until a migrated article is republished.
// Only a live published version is ever returned; never render draft content.
export async function legacyPublicResponse(request:Request):Promise<Response|null>{
  const match=new URL(request.url).pathname.match(/^\/articolo\/([a-z0-9-]{1,110})(\/cover)?$/);
  if(!match||!legacySlugSet.has(match[1])||!storageReady()||!["GET","HEAD"].includes(request.method))return null;
  try {const {state}=await readState();const a=state.articles.find(x=>legacyEntry(x)&&x.slug===match[1]);
    if(!a?.legacyOverride)return null;
    if(!a.live||Date.parse(a.live.publishAt)>Date.now())return new Response("Articolo non trovato",{status:404,headers:commonHeaders});
    if(match[2])return a.live.cover?await coverResponse(a.live.cover,false):new Response(null,{status:404,headers:commonHeaders});
    return articlePage(a);
  }catch{return null;} // Existing public archive remains available if storage is unavailable.
}

export async function publishedDossierResponse(request:Request):Promise<Response> {
  if(!["GET","HEAD"].includes(request.method))return new Response(null,{status:405,headers:commonHeaders});
  const path=new URL(request.url).pathname.replace(/\/$/,"");
  const page=dossierPage(path,(await publishedCatalog()).map(a=>({...a,author:displayAuthor(a.category,a.author)})));
  if(!page)return html("Dossier non trovato — ONIRIXA",'<main class="article"><h1>Dossier non trovato</h1><a href="/dossier">Tutti i dossier</a></main>'+footer,{status:404});
  return html(page.seo.title+" — ONIRIXA",page.body,{private:false,seo:page.seo});
}
