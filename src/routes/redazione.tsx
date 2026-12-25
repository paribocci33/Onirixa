import { createFileRoute, Link } from "@tanstack/react-router";
import { EditorialHeader, EditorialFooter } from "@/components/onirixa/editorial-chrome";

export const Route = createFileRoute("/redazione")({
  head: () => ({ meta: [
    { title: "La redazione — ONIRIXA" },
    { name: "description", content: "Conosci Onirixa, la sua redazione e gli autori della rivista indipendente." },
    { property: "og:title", content: "La redazione — ONIRIXA" },
  ] }),
  component: Redazione,
});

const contributors = [
  { name: "Filippo Bocciolesi", role: "Fondatore e curatore editoriale", description: "Tecnologia, reportage e interviste. Ha curato lo speciale Le voci di Betlemme.", article: "Essere cristiani a Betlemme", href: "/articolo/essere-cristiani-a-betlemme" },
  { name: "Andrea Turinghi", role: "Autore · Tecnologia ed economia", description: "Approfondimenti sull’intelligenza artificiale, la competitività e l’economia dell’innovazione.", article: "L’Europa non può limitarsi a regolare l’intelligenza artificiale", href: "/articolo/europa-intelligenza-artificiale" },
  { name: "Anselmo Paribocci", role: "Autore · Esteri e scienza", description: "Articoli di politica internazionale e divulgazione scientifica.", article: "Il G7 di Parigi e il nuovo equilibrio tra Stati Uniti ed Europa", href: "/articolo/g7-parigi" },
];

function Redazione() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <EditorialHeader compact />
      <main className="mx-auto max-w-3xl px-5 pb-24 pt-12 sm:px-8 sm:pt-20">
        <Link to="/" className="font-sans text-xs uppercase tracking-wide text-muted-foreground hover:text-foreground">← Homepage</Link>
        <h1 className="mt-7 font-display text-[clamp(2.6rem,7vw,4.4rem)] font-bold leading-tight">La redazione</h1>
        <p className="mt-7 max-w-2xl font-display text-xl leading-relaxed sm:text-2xl">Onirixa è una rivista indipendente per leggere il mondo, la tecnologia e l’economia con più tempo e meno rumore.</p>
        <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-muted-foreground">Uno spazio di approfondimento, reportage e confronto per orientarsi nel presente: dalle trasformazioni dell’economia e della tecnologia alle grandi questioni internazionali.</p>
        <section className="mt-14 border-t border-foreground pt-7" aria-labelledby="autori-title">
          <h2 id="autori-title" className="font-display text-3xl font-bold">Le nostre firme</h2>
          <div className="mt-4 divide-y divide-border">
            {contributors.map((person) => <article key={person.name} className="py-7 sm:py-9">
              <p className="font-sans text-[11px] font-medium uppercase tracking-wide text-accent">{person.role}</p>
              <h3 className="mt-3 font-display text-2xl font-bold">{person.name}</h3>
              <p className="mt-3 font-sans text-base leading-relaxed text-muted-foreground">{person.description}</p>
              <a href={person.href} className="mt-4 inline-block font-sans text-sm font-medium underline underline-offset-4 hover:text-accent">{person.article} →</a>
            </article>)}
          </div>
        </section>
        <section className="mt-10 border-t border-foreground pt-7" aria-labelledby="contact-title">
          <h2 id="contact-title" className="font-display text-3xl font-bold">Scrivici</h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground">Hai una storia da raccontare, una segnalazione, una proposta di collaborazione o una rettifica? Puoi contattare la redazione.</p>
          <a href="mailto:redazione@onirixa.it" className="mt-4 inline-block break-all font-sans text-sm font-medium underline underline-offset-4 hover:text-accent">redazione@onirixa.it</a>
          <p className="mt-4 font-sans text-xs text-muted-foreground">Per sapere come trattiamo i dati, consulta la <a href="/privacy" className="underline underline-offset-4 hover:text-accent">Privacy Policy</a>.</p>
        </section>
      </main>
      <EditorialFooter />
    </div>
  );
}
