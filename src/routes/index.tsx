
import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import aiCover from "@/assets/onirixa/ai-reader-cover.jpg";
import bocciataCover from "@/assets/onirixa/la-bocciata-cover.jpeg";
import icecubeCover from "@/assets/onirixa/icecube-south-pole.jpg";
import trumpPutinCover from "@/assets/onirixa/trump-putin-alaska.jpg";
import paraguayCover from "@/assets/onirixa/paraguay-tanques.jpg";
import g7Cover from "@/assets/onirixa/g7-parigi-rubio.jpg";
import europaAiCover from "@/assets/onirixa/europa-ai.jpg";
import nvidiaCover from "@/assets/onirixa/nvidia-huang.jpg";
import { EditorialFooter, EditorialHeader, editorialSections } from "@/components/onirixa/editorial-chrome";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ONIRIXA — Idee sul presente" },
      {
        name: "description",
        content:
          "ONIRIXA è una rivista editoriale indipendente dedicata a esteri, tecnologia, economia, opinioni e reportage.",
      },
      { property: "og:title", content: "ONIRIXA — Idee sul presente" },
      {
        property: "og:description",
        content:
          "Una rivista indipendente per leggere il presente con più tempo e meno rumore.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const sections = editorialSections;

type SectionId = (typeof sections)[number]["id"];

type Article = {
  section?: SectionId;
  id?: string;
  category: string;
  date: string;
  publishedAt: string;
  title: string;
  excerpt: string;
  href?: string;
  cover?: string;
  coverAlt?: string;
  readingTime?: string;
  author?: string;
};

// Add new articles here with an ISO publication date;
// the newest automatically leads the home.

const articles: Article[] = [
  {
    id: "la-fede-oltre-il-muro",
    category: "Speciale Natale 2026",
    date: "24 dicembre 2026",
    publishedAt: "2026-12-24",
    title: "La fede oltre il muro",
    excerpt: "Permessi, checkpoint e cancelli stradali: nella testimonianza di una famiglia di Betlemme, la libertà di movimento diventa una condizione essenziale per lavorare, studiare e professare la propria fede.",
    href: "/articolo/la-fede-oltre-il-muro",
    readingTime: "6 min di lettura",
    author: "Filippo Bocciolesi",
  },
  {
    id: "essere-cristiani-a-betlemme",
    category: "Speciale Natale 2026",
    date: "21 dicembre 2026",
    publishedAt: "2026-12-21",
    title: "Essere cristiani a Betlemme",
    excerpt: "Dalla casa di famiglia a Beit Sahour alle cornamuse della vigilia: i ricordi di una famiglia palestinese svelano una città che per il mondo è un simbolo e per chi vi abita è casa.",
    href: "/articolo/essere-cristiani-a-betlemme",
    readingTime: "5 min di lettura",
    author: "Filippo Bocciolesi",
  },
  {
    id: "macron-corp",
    category: "La bocciata",
    date: "19 dicembre 2026",
    publishedAt: "2026-12-19",
    title: "Macron Corp: dalla République alla start-up",
    excerpt:
      "Dopo aver trascorso dieci anni cercando di trasformare la Francia in una start-up nation, Emmanuel Macron potrebbe diventare un imprenditore tecnologico. Ma, curiosamente, non necessariamente in Francia.",
    href: "/articolo/macron-corp",
    cover: bocciataCover,
    coverAlt: "Disegno a penna di un uomo in giacca che lancia una boccia",
    readingTime: "3 min di lettura",
  },
  {
    id: "nvidia-huang",
    category: "Economia",
    date: "24 novembre 2026",
    publishedAt: "2026-11-24",
    title:
      "Nvidia, il ritorno di Jensen Huang e il potere dell'intelligenza artificiale",
    excerpt:
      "Il fondatore torna alla guida del colosso americano dei semiconduttori dopo una breve assenza. Intanto, i risultati record raccontano quanto l'intera industria dell'intelligenza artificiale dipenda da una sola azienda.",
    href: "/articolo/nvidia-oltre-huang",
    cover: nvidiaCover,
    coverAlt:
      "Jensen Huang, fondatore e amministratore delegato di Nvidia",
    readingTime: "4 min di lettura",
    author: "Andrea Turinghi",
  },
  {
    id: "europa-ai",
    category: "Tecnologia",
    date: "13 novembre 2026",
    publishedAt: "2026-11-13",
    title: "L'Europa non può limitarsi a regolare l'intelligenza artificiale",
    excerpt:
      "Al vertice di Dublino, i leader europei discutono di investimenti, autonomia tecnologica e competitività. La sfida è costruire un'alternativa alla dipendenza dalle grandi aziende americane e cinesi.",
    href: "/articolo/europa-intelligenza-artificiale",
    cover: europaAiCover,
    coverAlt: "L'Europa e la sfida dell'intelligenza artificiale",
    readingTime: "4 min di lettura",
    author: "Andrea Turinghi",
  },
  {
    id: "g7-parigi",
    category: "Esteri",
    date: "9 novembre 2026",
    publishedAt: "2026-11-09",
    title: "Il G7 di Parigi e il nuovo equilibrio tra Stati Uniti ed Europa",
    excerpt:
      "Dall'Ucraina al Medio Oriente, i ministri degli Esteri delle principali democrazie industrializzate si riuniscono nella capitale francese per cercare una posizione comune sulle grandi crisi internazionali.",
    href: "/articolo/g7-parigi",
    cover: g7Cover,
    coverAlt:
      "Marco Rubio incontra Johann Wadephul durante il G7 di Parigi",
    readingTime: "3 min di lettura",
    author: "Anselmo Paribocci",
  },
  {
    id: "paraguay",
    category: "Esteri",
    date: "9 novembre 2026",
    publishedAt: "2026-11-09",
    title: "Paraguay nel caos: crolla la banca Ueno, cade il presidente Peña",
    excerpt:
      "Il collasso di Ueno Bank travolge il sistema politico paraguayano: milioni di risparmiatori senza accesso ai propri conti, proteste nelle piazze e le dimissioni del presidente Santiago Peña.",
    href: "/articolo/paraguay-nel-caos",
    cover: paraguayCover,
    coverAlt:
      "Mezzi militari durante le celebrazioni per l'insediamento del presidente Santiago Peña, il 16 agosto 2023.",
    readingTime: "4 min di lettura",
  },
  {
    id: "serbia",
    category: "La bocciata",
    date: "30 ottobre 2026",
    publishedAt: "2026-10-30",
    title: "Gli studenti hanno vinto. Ma chi ha detto che abbia vinto l'Europa?",
    excerpt:
      "La caduta di Vučić non significa necessariamente una vittoria dell'europeismo. La Serbia resta sospesa tra Bruxelles, Mosca e Pechino, mentre il voto degli studenti apre interrogativi sul futuro del Paese.",
    href: "/articolo/gli-studenti-hanno-vinto",
    cover: bocciataCover,
    coverAlt: "Disegno a penna di un uomo in giacca che lancia una boccia",
    readingTime: "6 min di lettura",
  },
  {
    category: "La bocciata",
    date: "19 ottobre 2026",
    publishedAt: "2026-10-19",
    title: "La Francia spende più dell’Unione Sovietica?",
    excerpt:
      "Una frase provocatoria che contiene un fondo di verità. Ma non quello che molti immaginano.",
    href: "/articolo/francia-spesa-pubblica",
    cover: bocciataCover,
    coverAlt: "Disegno a penna di un uomo in giacca che lancia una boccia",
    readingTime: "4 min di lettura",
  },
  {
    id: "esteri",
    category: "Esteri",
    date: "12 ottobre 2026",
    publishedAt: "2026-10-12",
    title: "Trump riapre al diesel russo: accordo con Putin per frenare i prezzi",
    excerpt:
      "Washington allenta temporaneamente le sanzioni sul combustibile russo: oltre 300.000 tonnellate di diesel in arrivo, tra critiche di Kiev e del Congresso.",
    href: "/articolo/trump-diesel-russo",
    readingTime: "3 min di lettura",
    cover: trumpPutinCover,
    coverAlt: "Donald Trump accoglie Vladimir Putin in Alaska, il 15 agosto 2025",
  },
  {
    id: "scienza",
    category: "Scienza",
    date: "6 ottobre 2026",
    publishedAt: "2026-10-06",
    title:
      "Nobel per la Fisica 2026 a Francis Halzen: premiato il “cacciatore di particelle fantasma”",
    excerpt:
      "Il fisico belga-statunitense riceve il Nobel per aver trasformato il ghiaccio dell'Antartide in un osservatorio capace di catturare i neutrini provenienti dagli angoli più remoti dell'Universo.",
    href: "/articolo/nobel-halzen",
    readingTime: "3 min di lettura",
    author: "Anselmo Paribocci",
    cover: icecubeCover,
    coverAlt:
      "L'IceCube Laboratory al Polo Sud di notte, sotto la Via Lattea e l'aurora australe",
  },
  {
    id: "dai-ciampi-boys",
    category: "La bocciata",
    date: "2 ottobre 2026",
    publishedAt: "2026-10-02",
    title: "Dai Ciampi boys ai Trump boys",
    excerpt:
      "Ogni epoca ha i suoi boys. La frontiera si è spostata dall'altra parte dell'Atlantico e ha cambiato natura: dalla finanza alla Super Intelligence.",
    href: "/articolo/la-bocciata",
    cover: bocciataCover,
    coverAlt: "Disegno a penna di un uomo in giacca che lancia una boccia",
    readingTime: "5 min di lettura",
  },
  {
    id: "tecnologia",
    category: "Tecnologia",
    date: "28 settembre 2026",
    publishedAt: "2026-09-28",
    title: "La grande corsa all’AI ha un problema: il conto",
    excerpt:
      "Le previsioni sull’estinzione dell’umanità arrivano mentre l’industria brucia capitali enormi. Quanto è sostenibile la corsa che sta costruendo l’intelligenza artificiale?",
    href: "/articolo/corsa-ai-conto",
    cover: aiCover,
    coverAlt: "Scrivania con computer e schermi in uno studio",
    readingTime: "8 min di lettura",
    author: "Filippo Bocciolesi",
  },
  {
    category: "Tecnologia",
    date: "24 settembre 2026",
    publishedAt: "2026-09-24",
    title: "Gli algoritmi hanno imparato la cortesia",
    excerpt:
      "Come il machine learning sta ridefinendo il tono delle conversazioni digitali, e cosa perdiamo quando una macchina impara a rassicurarci.",
  },
  {
    category: "Digitale",
    date: "15 settembre 2026",
    publishedAt: "2026-09-15",
    title: "La memoria che non ci appartiene",
    excerpt:
      "Chi custodisce i nostri ricordi quando li affidiamo al cloud, e quale parte della nostra storia resta davvero nostra.",
  },
  {
    id: "lavoro",
    category: "Lavoro",
    date: "10 settembre 2026",
    publishedAt: "2026-09-10",
    title: "Il lavoro che nessuno ha ancora inventato",
    excerpt:
      "Le competenze che faranno la differenza nei prossimi cinque anni non sono necessariamente quelle che oggi sappiamo misurare.",
  },
  {
    category: "Analisi",
    section: "economia",
    date: "5 settembre 2026",
    publishedAt: "2026-09-05",
    title: "Produttività: la parola più abusata del decennio",
    excerpt:
      "Perché misurare il tempo non significa rendere il lavoro migliore, né comprendere ciò che produce davvero valore.",
  },
  {
    category: "Economia locale",
    date: "22 agosto 2026",
    publishedAt: "2026-08-22",
    title: "Botteghe: l’economia che non si fa online",
    excerpt:
      "Le piccole imprese che stanno riscrivendo i quartieri, lontano dalle retoriche della città vetrina.",
  },
];

// Each article has a main home section; an explicit section overrides its editorial category.
const sectionByCategory: Record<string, SectionId> = {
  Esteri: "esteri",
  Geopolitica: "esteri",
  Tecnologia: "tecnologia",
  Scienza: "tecnologia",
  Digitale: "tecnologia",
  Economia: "economia",
  Lavoro: "economia",
  "Economia locale": "economia",
  Opinioni: "opinioni",
  Editoriali: "opinioni",
  "La bocciata": "opinioni",
  Reportage: "reportage",
  Interviste: "reportage",
  Inchieste: "reportage",
  Speciali: "reportage",
  "Speciale Natale 2026": "reportage",
};

const sortedArticles = [...articles].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt),
);


function sectionForArticle(article: Article): SectionId {
  const category = article.category.trim();
  return article.section ?? sectionByCategory[category] ?? (category.startsWith("Speciale ") ? "reportage" : "opinioni");
}

function ArticlePreview({ article }: { article: Article }) {
  const content = (
    <>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
        <span className={article.category === "La bocciata" ? "font-display text-lg font-bold normal-case text-foreground" : undefined}>
          {article.category}
        </span>
        <span aria-hidden="true">·</span>
        <time dateTime={article.publishedAt}>{article.date}</time>
        {!article.href && <><span aria-hidden="true">·</span><span>Solo anteprima</span></>}
      </div>
      <h3 className="mt-4 max-w-[25ch] text-balance font-display text-[clamp(1.8rem,5vw,2.75rem)] font-bold leading-[1.15] decoration-1 underline-offset-8 group-hover:underline">
        {article.title}
      </h3>
      <p className="mt-4 max-w-2xl font-sans text-[15px] leading-relaxed text-muted-foreground sm:text-base">
        {article.excerpt}
      </p>
    </>
  );
  return (
    <article
      id={article.id && !sections.some((section) => section.id === article.id) ? article.id : undefined}
      className="scroll-mt-8 border-b border-border py-10 sm:py-14"
    >
      {article.href ? <a href={article.href} className="group block">{content}</a> : content}
    </article>
  );
}

function normalizeSearch(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("it").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function EditorialSearch({ catalog }: { catalog: Article[] }) {
  const [query, setQuery] = useState("");
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  const results = terms.length ? catalog.filter((article) => {
    if (!article.href) return false;
    const haystack = normalizeSearch([article.title, article.excerpt, article.category, article.author ?? "", sectionForArticle(article)].join(" "));
    return terms.every((term) => haystack.includes(term));
  }) : [];
  return (
    <section id="cerca" aria-labelledby="search-title" className="mb-16 scroll-mt-8 border-b border-border pb-9 sm:mb-20">
      <h2 id="search-title" className="font-display text-2xl font-bold sm:text-3xl">Cerca negli articoli</h2>
      <form role="search" className="mt-4 flex flex-wrap items-stretch gap-2" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="article-search" className="sr-only">Titolo, argomento, autore o categoria</label>
        <input id="article-search" className="min-w-0 flex-1 border border-border bg-background px-4 py-3 font-sans text-sm outline-none focus:border-foreground focus:ring-1 focus:ring-foreground" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Titolo, argomento, autore…" autoComplete="off" maxLength={120} />
        {query && <button type="button" className="border border-border px-4 font-sans text-xs hover:border-foreground" onClick={() => setQuery("")}>Cancella</button>}
      </form>
      {terms.length > 0 && <div className="mt-5" aria-live="polite">
        <p className="font-sans text-xs text-muted-foreground">{results.length === 1 ? "1 articolo trovato" : results.length + " articoli trovati"}</p>
        {results.length === 0 ? <p className="mt-3 font-sans text-sm">Nessun risultato. Prova con un’altra parola chiave.</p> : <ul className="mt-3 divide-y divide-border">
          {results.map((article) => <li key={article.href} className="py-4">
            <a href={article.href ?? "/"} className="group block">
              <p className="font-sans text-[10px] uppercase tracking-wide text-muted-foreground">{article.category} · {article.date}{article.author ? " · " + article.author : ""}</p>
              <h3 className="mt-2 font-display text-lg font-bold underline-offset-4 group-hover:underline">{article.title}</h3>
              <p className="mt-1 font-sans text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
            </a>
          </li>)}
        </ul>}
      </div>}
    </section>
  );
}

function Index() {
  const [cmsArticles, setCmsArticles] = useState<Article[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    // Same-origin, public metadata only. No draft content, cookies or external trackers.
    fetch("/api/cms/articles", { signal: controller.signal, credentials: "omit" })
      .then(async (response) => response.ok ? response.json() : [])
      .then((data: unknown) => {
        if (!Array.isArray(data)) return;
        const valid = data.filter((a): a is Article => a && typeof a.title === "string" && typeof a.author === "string" && typeof a.excerpt === "string" && typeof a.date === "string" && typeof a.publishedAt === "string" && typeof a.category === "string" && typeof a.href === "string" && (/^\/articolo\/cms\/[a-z0-9-]{1,110}$/.test(a.href) || sortedArticles.some(original => original.href === a.href)));
        setCmsArticles(valid.map(a => {
          const original = sortedArticles.find(entry => entry.href === a.href);
          return {...original, ...a, section: sections.some(s=>s.id===a.section) ? a.section : undefined, id: "cms-" + a.id, cover: a.cover === a.href + "/cover" ? a.cover : undefined};
        }));
      }).catch(() => { /* Keep the established editorial archive available. */ });
    return () => controller.abort();
  }, []);
  const updatedPaths = new Set(cmsArticles.map(a=>a.href));
  const catalog = [...cmsArticles, ...sortedArticles.filter(a=>!a.href || !updatedPaths.has(a.href))].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const featured = catalog.find(article => article.href);
  if (!featured) return null;

  return (
    <div id="inizio" className="min-h-screen bg-background text-foreground">
      <EditorialHeader />

      <main className="mx-auto max-w-3xl px-5 pb-24 pt-14 sm:px-8 sm:pt-20">
        <EditorialSearch catalog={catalog} />
        <section
          id="in-evidenza"
          aria-labelledby="featured-title"
          className="scroll-mt-8"
        >
          <p className="mb-6 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            In evidenza
          </p>

          <a href={featured.href ?? "/"} className="group block">
            <div>
              {featured.category === "La bocciata" && (
                <p className="mb-5 font-display text-2xl font-bold sm:text-3xl">
                  La bocciata
                </p>
              )}

              <div className="flex flex-wrap gap-x-3 gap-y-1 font-sans text-[11px] uppercase tracking-wide text-muted-foreground">
                {featured.category !== "La bocciata" && (
                  <>
                    <span>{featured.category}</span>
                    <span aria-hidden="true">·</span>
                  </>
                )}

                <time dateTime={featured.publishedAt}>
                  {featured.date}
                </time>

                {featured.readingTime && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{featured.readingTime}</span>
                  </>
                )}
              </div>

              <h1
                id="featured-title"
                className="mt-5 text-balance font-display text-[clamp(2.35rem,7vw,4.75rem)] font-bold leading-[1.08] text-foreground decoration-1 underline-offset-8 group-hover:underline"
              >
                {featured.title}
              </h1>

              <p className="mt-6 max-w-2xl font-sans text-lg leading-relaxed text-muted-foreground sm:text-xl">
                {featured.excerpt}
              </p>

              {featured.author && (
                <p className="mt-6 font-sans text-xs text-muted-foreground">
                  Di {featured.author}
                </p>
              )}
            </div>

            {featured.cover && (
              <div className="mx-auto mt-9 max-w-md overflow-hidden">
                <img
                  src={featured.cover}
                  alt={featured.coverAlt ?? ""}
                  className="h-auto w-full transition duration-700 group-hover:scale-[1.01]"
                />
              </div>
            )}
          </a>
        </section>

        {sections.map((section) => {
          const sectionArticles = catalog.filter((article) => sectionForArticle(article) === section.id);
          return (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={section.id + "-title"}
              className="mt-24 scroll-mt-8 sm:mt-32"
            >
              <div className="flex items-end justify-between gap-4 border-b border-foreground pb-4">
                <h2 id={section.id + "-title"} className="font-display text-3xl font-bold leading-tight sm:text-4xl">
                  {section.label}
                </h2>
                <a href="#inizio" className="shrink-0 font-sans text-[10px] uppercase tracking-wide text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">Menu ↑</a>
              </div>
              {sectionArticles.length > 0 ? (
                <div>
                  {sectionArticles.map((article) => <ArticlePreview key={article.title} article={article} />)}
                </div>
              ) : (
                <p className="py-10 font-sans text-sm leading-relaxed text-muted-foreground">Non ci sono ancora articoli in questa sezione.</p>
              )}
            </section>
          );
        })}
      </main>

      <EditorialFooter />
    </div>
  );
}
