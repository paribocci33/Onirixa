import { createFileRoute, Link } from "@tanstack/react-router";
import { EditorialFooter, EditorialHeader } from "@/components/onirixa/editorial-chrome";
import bocciataCover from "@/assets/onirixa/la-bocciata-cover.jpeg";

const title = "Macron Corp: dalla République alla start-up";
const subtitle = "Dopo aver trascorso dieci anni cercando di trasformare la Francia in una start-up nation, Emmanuel Macron potrebbe diventare un imprenditore tecnologico. Ma, curiosamente, non necessariamente in Francia.";

export const Route = createFileRoute("/articolo/macron-corp")({
  head: () => ({
    meta: [
      { title: "La bocciata — " + title + " — ONIRIXA" },
      { name: "description", content: subtitle },
      { property: "og:title", content: title },
      { property: "og:description", content: subtitle },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://www.onirixa.it/articolo/macron-corp" },
      { property: "og:image", content: new URL(bocciataCover, "https://www.onirixa.it").href },
      { property: "article:published_time", content: "2026-12-19" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArticoloMacronCorp,
});

const paragraphGroups: { heading?: string; paragraphs: string[] }[] = [
  {
    paragraphs: [
      "Un tempo i presidenti della Repubblica, terminato il proprio mandato, scrivevano le memorie. Oggi, evidentemente, preparano un business plan.",
      "Emmanuel Macron, che concluderà il proprio mandato nel 2027, starebbe valutando una carriera imprenditoriale nel settore delle nuove tecnologie. Secondo le indiscrezioni della stampa francese e britannica, il progetto potrebbe comprendere un'impresa tecnologica, un incubatore di start-up e una fondazione internazionale.",
      "Qualcuno, nel suo entourage, avrebbe già trovato il nome: Macron Corp.",
      "Difficile immaginarne uno più macroniano.",
    ],
  },
  {
    heading: "La start-up nation, ma all'estero",
    paragraphs: [
      "Nel 2017 Macron si presentava come il presidente di una Francia moderna, dinamica, capace di competere con la Silicon Valley. La Francia sarebbe dovuta diventare una *start-up nation*, un Paese nel quale imprenditori e investitori avrebbero trovato le condizioni ideali per costruire il futuro.",
      "Dieci anni dopo, il presidente che ha promosso questa visione sembrerebbe intenzionato a metterla personalmente in pratica.",
      "Con un piccolo dettaglio: potrebbe farlo all'estero.",
      "Naturalmente, un imprenditore ha tutto il diritto di scegliere dove sviluppare la propria attività. Ma quando l'imprenditore in questione è colui che per un decennio ha cercato di convincere il mondo a investire in Francia, la scelta assume un significato leggermente diverso.",
      "Sarebbe interessante conoscere il giudizio di Emmanuel Macron, presidente della Repubblica, sulla decisione di Emmanuel Macron, imprenditore.",
    ],
  },
  {
    heading: "Dall'Eliseo al venture capital",
    paragraphs: [
      "Prima di entrare all'Eliseo, Macron era stato un banchiere d'affari. La sua generazione politica ha progressivamente sostituito il vocabolario della politica tradizionale con quello dell'impresa.",
      "Le riforme sono diventate trasformazioni, i programmi sono diventati roadmap, i cittadini sono diventati stakeholder.",
      "Persino la politica ha iniziato a parlare di ecosistemi.",
      "Il passaggio dall'Eliseo a un incubatore tecnologico potrebbe quindi richiedere meno adattamento linguistico di quanto si possa immaginare.",
      "Rimarrebbe, naturalmente, una differenza: nel settore privato, prima o poi, qualcuno chiede di vedere i risultati.",
    ],
  },
  {
    heading: "Il capitale che non compare in bilancio",
    paragraphs: [
      "Qualunque sia il progetto imprenditoriale di Macron, l'ex presidente disporrà di una risorsa difficilmente replicabile da un giovane fondatore: il proprio capitale relazionale.",
      "Dieci anni di incontri con capi di Stato, amministratori delegati e investitori rappresentano un patrimonio di enorme valore.",
      "Dove finisce il capitale politico e dove comincia quello privato?",
      "È una domanda che non riguarda soltanto Macron, ma una classe dirigente occidentale sempre più abituata a muoversi tra istituzioni pubbliche, fondazioni, società di consulenza e grandi gruppi industriali.",
      "Il potere non scompare necessariamente quando si lascia una carica. Talvolta cambia semplicemente forma giuridica.",
    ],
  },
  {
    heading: "I nuovi boys",
    paragraphs: [
      "Negli anni Novanta il prestigio delle élite economiche passava attraverso le banche centrali, i ministeri del Tesoro e le grandi istituzioni finanziarie.",
      "Oggi passa sempre più attraverso l'intelligenza artificiale, i fondi di investimento e le infrastrutture digitali.",
      "La tecnologia non è più soltanto uno strumento del potere economico. È diventata uno dei luoghi nei quali il potere si concentra.",
      "In questo senso, l'eventuale scelta di Macron sarebbe perfettamente coerente con lo spirito del nostro tempo.",
      "Non sarebbe necessariamente un abbandono della politica, quanto un cambiamento del luogo in cui si esercita il potere.",
    ],
  },
  {
    heading: "Choose France",
    paragraphs: [
      "Per anni Macron ha invitato gli imprenditori internazionali a scegliere la Francia, attraverso una strategia di promozione degli investimenti significativamente chiamata *Choose France*.",
      "Adesso potrebbe trovarsi nella condizione di dover scegliere personalmente.",
      "Sarebbe, in fondo, un esperimento interessante.",
      "Dopo dieci anni di presidenza, Emmanuel Macron potrebbe finalmente verificare la qualità dell'ambiente imprenditoriale che ha contribuito a costruire.",
      "Sempre che decida di farlo in Francia.",
    ],
  },
];

function ArticoloMacronCorp() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <EditorialHeader compact />
      <main className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
        <div className="border-b border-border py-5 font-sans text-[10px] uppercase tracking-wide text-muted-foreground">
          <Link to="/" className="transition-colors hover:text-foreground">← Homepage</Link>
        </div>
        <article>
          <header className="pt-12 sm:pt-20">
            <p className="font-display text-2xl font-bold sm:text-3xl">La bocciata</p>
            <p className="mt-4 font-sans text-[11px] uppercase tracking-wide text-muted-foreground">
              Rubrica del direttore <span className="mx-2">·</span> <time dateTime="2026-12-19">19 dicembre 2026</time> <span className="mx-2">·</span> 3 min di lettura
            </p>
            <h1 className="mt-5 text-balance font-display text-[clamp(2.5rem,7vw,4.6rem)] font-bold leading-[1.08]">{title}</h1>
            <p className="mt-7 font-sans text-lg leading-relaxed text-muted-foreground sm:text-xl">{subtitle}</p>
          </header>
          <div className="mx-auto mt-12 max-w-2xl space-y-6 font-display text-[17px] leading-[1.85] sm:text-[18px]">
            {paragraphGroups.map((group, groupIndex) => (
              <section key={group.heading ?? "intro"} className="flow-root space-y-6">
                {groupIndex === 0 && (
                  <img src={bocciataCover} alt="Disegno a penna di un uomo in giacca che lancia una boccia" className="float-left mr-5 mb-2 w-32 sm:w-44" />
                )}
                {group.heading && (
                  <h2 className="mb-5 mt-12 border-t border-border pt-8 font-display text-[26px] font-bold leading-tight sm:text-[30px]">{group.heading}</h2>
                )}
                {group.paragraphs.map((paragraph, index) => (
                  <p key={index}>
                    {paragraph.split("*").map((part, partIndex) => partIndex % 2 === 1 ? <em key={partIndex}>{part}</em> : part)}
                  </p>
                ))}
              </section>
            ))}
          </div>
          <section className="mx-auto mt-12 max-w-2xl border-t border-border pt-5 font-sans text-xs text-muted-foreground">
            <h2 className="font-medium uppercase tracking-wide">Fonti</h2>
            <ul className="mt-3 space-y-2">
              <li><a href="https://www.aol.com/articles/macron-plans-macron-corp-tech-170611000.html" target="_blank" rel="noreferrer" className="underline underline-offset-4">The Telegraph, via AOL — 9 dicembre 2026</a></li>
              <li><a href="https://www.tgcom24.mediaset.it/mondo/emmenuel-macron-dopo-eliseo_119964454-202602k.shtml" target="_blank" rel="noreferrer" className="underline underline-offset-4">TGCOM24 — 10 dicembre 2026</a></li>
            </ul>
          </section>
          <div className="mt-14 flex items-center justify-between border-t border-foreground pt-5 font-sans text-[10px] uppercase tracking-wide text-muted-foreground">
            <span>La bocciata · Rubrica del direttore</span>
            <Link to="/" className="transition-colors hover:text-foreground">Torna alla homepage →</Link>
          </div>
        </article>
      </main>
      <EditorialFooter />
    </div>
  );
}
