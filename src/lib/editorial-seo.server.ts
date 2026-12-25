// Public metadata only. No analytics, cookies, external images or draft access.
import { deflateSync } from "node:zlib";
import { legacySeeds, legacyCovers } from "./legacy-articles.server";

export const SITE = "https://www.onirixa.it";
const BRAND = "/social-card.png";
export const dossiers = [
  { id: "betlemme", title: "Natale a Betlemme", description: "Le radici, la fede e la vita quotidiana dei cristiani palestinesi, attraverso il reportage e le testimonianze raccolte da ONIRIXA.", slugs: ["essere-cristiani-a-betlemme", "la-fede-oltre-il-muro"] },
  { id: "intelligenza-artificiale", title: "Intelligenza artificiale: industria e potere", description: "Tecnologia, investimenti, autonomia industriale e rapporti di potere: una lettura dell’intelligenza artificiale oltre gli annunci.", slugs: ["europa-intelligenza-artificiale", "nvidia-oltre-huang", "corsa-ai-conto", "la-bocciata"] },
  { id: "europa", title: "L’Europa tra politica e potere", description: "Diplomazia internazionale, trasformazioni politiche e le sfide economiche dell’Europa nei nostri articoli e commenti.", slugs: ["g7-parigi", "gli-studenti-hanno-vinto", "francia-spesa-pubblica", "macron-corp"] },
] as const;
export function dossierIds(slug: string): string[] { return dossiers.filter(d => (d.slugs as readonly string[]).includes(slug)).map(d => d.id); }
export function validDossiers(values: unknown[]): string[] { return dossiers.map(d=>d.id).filter(id=>values.includes(id)); }
export type PublicArticle = { slug:string; href:string; title:string; excerpt:string; author:string; category:string; publishedAt:string; cover?:string; coverAlt?:string; dossierIds:string[]; };
export const baselineCatalog: PublicArticle[] = legacySeeds.map(s => ({ slug:s.slug, href:"/articolo/"+s.slug, title:s.title, excerpt:s.excerpt, author:s.author, category:s.displayCategory, publishedAt:s.date, cover:legacyCovers[s.slug], coverAlt:s.coverAlt, dossierIds:dossierIds(s.slug) }));
export const escapeHtml=(v:unknown)=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));
const esc=escapeHtml;
const absolute=(path:string)=>SITE+path;
const imagePath=(value?:string)=>value && /^\/(?:assets\/[a-zA-Z0-9_.-]+\.(?:jpg|jpeg|png|webp)|articolo\/(?:cms\/)?[a-z0-9-]+\/cover)$/.test(value)?value:BRAND;
const publisher={"@type":"Organization",name:"ONIRIXA",url:SITE,logo:{"@type":"ImageObject",url:absolute(BRAND)}};
type Seo={title:string;description:string;path:string;image?:string;alt?:string;article?:PublicArticle;schema?:Record<string,unknown>};
export function articleSeo(a:PublicArticle):Seo{return {title:a.title,description:a.excerpt,path:a.href,image:a.cover,alt:a.coverAlt,article:a};}
export function pageSeo(path:string):Seo|undefined {
  if(path==="/")return {title:"ONIRIXA — Idee sul presente",description:"Rivista indipendente di esteri, tecnologia, economia, opinioni e reportage. Leggere il presente con più tempo e meno rumore.",path,schema:{"@type":"WebSite",name:"ONIRIXA",url:SITE,inLanguage:"it-IT",publisher}};
  if(path==="/redazione")return {title:"Redazione — ONIRIXA",description:"La redazione di ONIRIXA, rivista editoriale indipendente.",path};
  if(path==="/privacy")return {title:"Privacy e cookie — ONIRIXA",description:"Informazioni sulla privacy e sui cookie della rivista ONIRIXA.",path};
  const a=baselineCatalog.find(x=>x.href===path);return a?articleSeo(a):undefined;
}
export function seoHead(s:Seo):string {
  const url=absolute(s.path), img=absolute(imagePath(s.image));
  const alt=imagePath(s.image)===BRAND?"ONIRIXA — Idee sul presente":s.alt||s.title;
  const m=(key:string,content:unknown,property=false)=>'<meta '+(property?'property':'name')+'="'+key+'" content="'+esc(content)+'">';
  const a=s.article;
  const schema=s.schema??(a?{"@type":"Article",headline:a.title,description:a.excerpt,datePublished:a.publishedAt,inLanguage:"it-IT",articleSection:a.category,mainEntityOfPage:{"@type":"WebPage","@id":url},url,image:[img],publisher,...(a.author?{author:{"@type":"Person",name:a.author}}:{})}:{"@type":"WebPage",name:s.title,description:s.description,url,inLanguage:"it-IT",publisher});
  return '<link rel="canonical" href="'+esc(url)+'">'+m('description',s.description)+m('robots','index, follow, max-image-preview:large')+m('og:title',s.title,true)+m('og:description',s.description,true)+m('og:url',url,true)+m('og:type',a?'article':'website',true)+m('og:site_name','ONIRIXA',true)+m('og:locale','it_IT',true)+m('og:image',img,true)+m('og:image:alt',alt,true)+(imagePath(s.image)===BRAND?m('og:image:width','1200',true)+m('og:image:height','630',true):'')+m('twitter:card','summary_large_image')+m('twitter:title',s.title)+m('twitter:description',s.description)+m('twitter:image',img)+m('twitter:image:alt',alt)+(a?m('article:published_time',a.publishedAt,true)+m('article:section',a.category,true):'')+'<script type="application/ld+json">'+JSON.stringify({"@context":"https://schema.org",...schema}).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")+'</script>';
}
// Only existing indexable, successful public HTML routes are enhanced. Preserve the body and security headers.
export async function enhanceSeo(response:Response, path:string, method:string):Promise<Response> {
  const s=pageSeo(path); if(!s||method!=="GET"||response.status!==200||!response.headers.get("content-type")?.includes("text/html")) return response;
  const text=await response.text();
  const updated=text.replace(/<head\b[^>]*>[\s\S]*?<\/head>/i,head=>{
    const clean=head.replace(/<meta\b[^>]*>/gi,tag=>/\b(?:name|property)\s*=\s*["'](?:description|robots|og:[^"']+|twitter:[^"']+|article:[^"']+)["']/i.test(tag)?"":tag).replace(/<link\b[^>]*>/gi,tag=>/\brel\s*=\s*["']canonical["']/i.test(tag)?"":tag);
    return clean.replace(/<\/head>/i,seoHead(s)+"</head>");
  });
  const headers=new Headers(response.headers); for(const key of ["content-length","content-encoding","etag"])headers.delete(key);
  return new Response(updated,{status:response.status,statusText:response.statusText,headers});
}
export function sitemap(catalog:PublicArticle[]):Response {
  const paths=["/","/redazione","/privacy","/dossier",...dossiers.map(d=>"/dossier/"+d.id),...catalog.map(a=>a.href)];
  const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[...new Set(paths)].map(p=>'<url><loc>'+esc(absolute(p))+'</loc></url>').join("")+'</urlset>';
  return new Response(xml,{headers:{"Content-Type":"application/xml; charset=utf-8","Cache-Control":"public, max-age=60, s-maxage=300","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"}});
}
export function dossierPage(path:string,catalog:PublicArticle[]):{seo:Seo;body:string}|undefined {
  const d=dossiers.find(d=>path==="/dossier/"+d.id); if(path!=="/dossier"&&!d)return undefined;
  const listFor=(id:string)=>catalog.filter(a=>a.dossierIds.includes(id)).sort((a,b)=>a.publishedAt.localeCompare(b.publishedAt));
  const title=d?d.title:"Dossier editoriali"; const description=d?d.description:"Percorsi di lettura tematici, reportage e approfondimenti di ONIRIXA, riuniti in un unico archivio.";
  const nav='<header><a href="/"><strong>ONIRIXA<i>.</i></strong></a><nav aria-label="Navigazione"><a href="/">Homepage</a> · <a href="/dossier">Dossier</a> · <a href="/#cerca">Cerca</a> · <a href="/redazione">Redazione</a></nav></header>';
  const articles=d?listFor(d.id):[];
  const card=(a:PublicArticle)=>'<article style="padding:28px 0;border-top:1px solid #ccc"><p class="eyebrow">'+esc(a.category)+' · <time datetime="'+esc(a.publishedAt)+'">'+esc(new Intl.DateTimeFormat("it-IT",{dateStyle:"long",timeZone:"Europe/Rome"}).format(new Date(a.publishedAt)))+'</time></p><h2 style="margin:8px 0 12px"><a href="'+esc(a.href)+'">'+esc(a.title)+'</a></h2><p>'+esc(a.excerpt)+'</p>'+(a.author?'<p class="muted">Di '+esc(a.author)+'</p>':'')+'<a href="'+esc(a.href)+'" class="muted">Leggi l’articolo →</a></article>';
  const content=d?articles.map(card).join("")||'<p class="muted">Non ci sono ancora articoli pubblicati.</p>':dossiers.map(entry=>'<section style="padding:30px 0;border-top:1px solid #ccc"><p class="eyebrow">'+listFor(entry.id).length+' articoli</p><h2 style="margin:8px 0 12px"><a href="/dossier/'+entry.id+'">'+esc(entry.title)+'</a></h2><p>'+esc(entry.description)+'</p><a href="/dossier/'+entry.id+'" class="muted">Esplora il dossier →</a></section>').join("");
  const items=d?articles.map(a=>({name:a.title,url:absolute(a.href)})):dossiers.map(x=>({name:x.title,url:absolute("/dossier/"+x.id)}));
  const schema={"@type":"CollectionPage",name:title,description,url:absolute(path),inLanguage:"it-IT",mainEntity:{"@type":"ItemList",itemListElement:items.map((item,i)=>({"@type":"ListItem",position:i+1,...item}))}};
  return {seo:{title,description,path,image:d&&articles.find(a=>a.cover)?.cover,schema},body:nav+'<main class="article"><a href="'+(d?'/dossier':'/')+'" class="muted">← '+(d?'TUTTI I DOSSIER':'HOMEPAGE')+'</a><p class="eyebrow" style="margin-top:30px">ONIRIXA · DOSSIER</p><h1>'+esc(title)+'</h1><p class="deck">'+esc(description)+'</p>'+content+'</main><footer><a href="/">Homepage</a><a href="/dossier">Dossier</a><a href="/redazione">Redazione</a><a href="/privacy">Privacy</a></footer>'};
}
export function articleDossierLinks(ids:string[]):string {const items=dossiers.filter(d=>ids.includes(d.id));return items.length?'<aside style="border-top:1px solid #ccc;margin-top:45px;padding:24px 0"><p class="eyebrow">Dossier editoriali</p>'+items.map(d=>'<p><a href="/dossier/'+d.id+'">'+esc(d.title)+' →</a></p>').join("")+'</aside>':"";}

// A first-party 1200 × 630 PNG fallback for text-only stories, generated without external services.
let brandPng:Uint8Array|undefined;
function makeBrandPng():Uint8Array {
  const width=1200,height=630, stride=width*3+1, raw=Buffer.alloc(stride*height);
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){const i=y*stride+1+x*3;raw[i]=248;raw[i+1]=247;raw[i+2]=244;}
  const rect=(x:number,y:number,w:number,h:number,c:number[])=>{for(let yy=y;yy<Math.min(height,y+h);yy++)for(let xx=x;xx<Math.min(width,x+w);xx++){const i=yy*stride+1+xx*3;raw[i]=c[0];raw[i+1]=c[1];raw[i+2]=c[2];}};
  const ink=[30,30,30],red=[153,27,38];rect(80,98,1040,3,ink);rect(80,525,1040,3,ink);
  const glyphs:Record<string,string[]>={O:["01110","11011","10001","10001","10001","11011","01110"],N:["10001","11001","11001","10101","10011","10011","10001"],I:["11111","00100","00100","00100","00100","00100","11111"],R:["11110","10011","10001","11110","10100","10010","10001"],X:["10001","11011","01010","00100","01010","11011","10001"],A:["01110","11011","10001","11111","10001","10001","10001"]};
  let x=110;for(const c of "ONIRIXA"){const glyph=glyphs[c];for(let y=0;y<7;y++)for(let col=0;col<5;col++)if(glyph[y][col]==="1")rect(x+col*23,200+y*23,23,23,ink);x+=138;}rect(x-9,338,23,23,red);
  const crc32=(data:Uint8Array)=>{let c=0xffffffff;for(const n of data){c^=n;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;};
  const chunk=(type:string,data:Uint8Array)=>{const t=Buffer.from(type),len=Buffer.alloc(4),crc=Buffer.alloc(4);len.writeUInt32BE(data.length);crc.writeUInt32BE(crc32(Buffer.concat([t,data])));return Buffer.concat([len,t,data,crc]);};
  const hdr=Buffer.alloc(13);hdr.writeUInt32BE(width,0);hdr.writeUInt32BE(height,4);hdr[8]=8;hdr[9]=2;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk("IHDR",hdr),chunk("IDAT",deflateSync(raw)),chunk("IEND",Buffer.alloc(0))]);
}
export function socialCard():Response {brandPng??=makeBrandPng();return new Response(brandPng as Uint8Array<ArrayBuffer>,{headers:{"Content-Type":"image/png","Cache-Control":"public, max-age=86400, s-maxage=86400","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"}});}
