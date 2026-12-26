import { createFileRoute, Link } from "@tanstack/react-router";
import { EditorialHeader, EditorialFooter } from "@/components/onirixa/editorial-chrome";
import type { ReactNode } from "react";

export const Route = createFileRoute("/trasparenza")({
  head: () => ({ meta: [
    { title: "Trasparenza editoriale — ONIRIXA" },
    { name: "description", content: "Condizioni di utilizzo, principi editoriali, rettifiche e segnalazioni, diritto d’autore di Onirixa." },
    { property: "og:title", content: "Trasparenza editoriale — ONIRIXA" },
  ] }),
  component: TransparencyPage,
});

const contact = "redazione@onirixa.it";
const linkStyle = "font-medium underline underline-offset-4 hover:text-accent break-words";
const sections = [
  { id: "termini", title: "Condizioni di utilizzo" },
  { id: "codice-etico", title: "Politica editoriale e codice etico" },
  { id: "rettifiche", title: "Rettifiche e segnalazioni" },
  { id: "diritto-autore", title: "Diritto d’autore e immagini" },
] as const;

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={id + "-title"} className="mt-12 scroll-mt-6 border-t border-foreground pt-7 sm:mt-16">
      <h2 id={id + "-title"} className="font-display text-2xl font-bold sm:text-3xl">{title}</h2>
      <div className="mt-5 space-y-4 font-sans text-base leading-relaxed text-foreground">{children}</div>
    </section>
  );
}

function Contact({ subject, children }: { subject: string; children: ReactNode }) {
  return <a className={linkStyle} href={"mailto:" + contact + "?subject=" + encodeURIComponent(subject)}>{children}</a>;
}

function TransparencyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <EditorialHeader compact />
      <main className="mx-auto max-w-3xl px-5 pb-20 pt-10 sm:px-8 sm:pt-16">
        <Link to="/" className="font-sans text-xs uppercase tracking-wide text-muted-foreground hover:text-foreground">← Homepage</Link>
        <h1 className="mt-7 font-display text-4xl font-bold leading-tight sm:text-5xl">Trasparenza editoriale</h1>
        <p className="mt-5 font-sans text-sm text-muted-foreground">Ultimo aggiornamento: <time dateTime="2026-12-26">26 dicembre 2026</time></p>
        <p className="mt-6 font-sans text-base leading-relaxed">Onirixa è un progetto editoriale indipendente. Qui sono raccolti i principi che guidano la pubblicazione, le condizioni di fruizione dei contenuti e le modalità per inviare richieste alla redazione.</p>
        <nav className="mt-7 flex flex-wrap gap-x-6 gap-y-3 font-sans text-sm" aria-label="Sezioni della trasparenza editoriale">
          {sections.map(({ id, title }) => <a key={id} href={"#" + id} className={linkStyle}>{title}</a>)}
        </nav>

        <Section id="termini" title="Condizioni di utilizzo">
          <p>La lettura di Onirixa è gratuita e non richiede un account. I contenuti sono destinati a informare, approfondire e favorire il confronto. Non costituiscono consulenza professionale individuale, né sostituiscono le fonti ufficiali o il parere di professionisti qualificati.</p>
          <p>La redazione si impegna a curare e verificare i contenuti secondo i principi indicati di seguito. Le informazioni possono evolvere nel tempo; eventuali inesattezze possono essere segnalate. Il sito può essere aggiornato, reso temporaneamente indisponibile o modificato per esigenze editoriali e tecniche.</p>
          <p>È richiesto un utilizzo lecito del sito, rispettoso dei diritti delle persone, della sicurezza dei servizi e dei materiali pubblicati. I collegamenti esterni conducono a risorse gestite da terzi, cui si applicano le rispettive condizioni e informative. Nulla in queste condizioni limita i diritti inderogabili riconosciuti dalla legge.</p>
          <p>Per le informazioni sul trattamento dei dati personali e sui cookie consulta la <a className={linkStyle} href="/privacy">Privacy e Cookie Policy</a>.</p>
        </Section>

        <Section id="codice-etico" title="Politica editoriale e codice etico">
          <p><strong>Accuratezza e fonti.</strong> Verificare le informazioni prima della pubblicazione, preferire fonti documentate e indipendenti, indicare provenienza e contesto, distinguere ciò che è accertato da ciò che è incerto o riferito da terzi. Le affermazioni controverse o potenzialmente lesive richiedono un controllo rafforzato e, quando pertinente, la ricerca di un riscontro o della posizione delle persone coinvolte.</p>
          <p><strong>Indipendenza e trasparenza.</strong> Distinguere cronaca, analisi, opinioni e testimonianze. Rendere riconoscibili eventuali contenuti sponsorizzati o conflitti di interesse rilevanti. Non presentare dichiarazioni o immagini alterate come documentazione autentica.</p>
          <p><strong>Dignità e riservatezza.</strong> Evitare dettagli personali non essenziali all’interesse pubblico; prestare particolare attenzione a minori, persone vulnerabili, fonti esposte a rischi, dati sensibili e immagini identificative. Concordare quando opportuno le modalità di attribuzione delle testimonianze e tutelare le fonti.</p>
          <p><strong>Responsabilità editoriale.</strong> Le informazioni generate o assistite da strumenti digitali, inclusa l’intelligenza artificiale se utilizzata, devono essere sottoposte a verifica umana; citazioni, dati e fonti non possono essere inventati. Gli errori accertati vengono trattati secondo la procedura di rettifica.</p>
        </Section>

        <Section id="rettifiche" title="Rettifiche e segnalazioni">
          <p>Se ritieni che un contenuto presenti un errore, una citazione inesatta, una lesione dei tuoi diritti, un problema di riservatezza o un utilizzo non autorizzato di materiali, puoi scrivere direttamente alla redazione.</p>
          <p>Per agevolare la valutazione, indica:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>l’indirizzo o il titolo dell’articolo e il passaggio interessato;</li>
            <li>il motivo della segnalazione e, se possibile, la correzione richiesta;</li>
            <li>eventuali fonti o elementi utili a verificare la richiesta;</li>
            <li>un recapito per ricevere risposta, senza inviare dati personali o documenti non necessari.</li>
          </ul>
          <p>La redazione esamina le richieste, può chiedere chiarimenti proporzionati e valuta la correzione, la rettifica, l’aggiornamento, l’eventuale rimozione o altra misura appropriata. Ove rilevante, le correzioni sostanziali saranno rese riconoscibili. Restano fermi i diritti e i termini previsti dalla legge, ove applicabili.</p>
          <div className="rounded-sm border border-border p-5 sm:p-6">
            <h3 className="font-display text-xl font-bold">Contatta la redazione</h3>
            <p className="mt-3 text-sm text-muted-foreground">Nessun modulo sul sito: il collegamento apre il tuo programma di posta elettronica e ti permette di scegliere cosa inviare.</p>
            <p className="mt-4"><Contact subject="Onirixa — Rettifica o segnalazione">Invia una rettifica o segnalazione →</Contact></p>
            <p className="mt-2 text-sm"><a href={"mailto:" + contact} className={linkStyle}>{contact}</a></p>
          </div>
          <p>Per esercitare i diritti relativi ai dati personali, consulta la <a className={linkStyle} href="/privacy#diritti">sezione dedicata della Privacy Policy</a>.</p>
        </Section>

        <Section id="diritto-autore" title="Diritto d’autore e immagini">
          <p>I testi, le fotografie, le illustrazioni e gli altri materiali sono tutelati secondo la normativa applicabile. I diritti appartengono ai rispettivi titolari; eventuali materiali di terzi restano soggetti alle relative licenze e condizioni.</p>
          <p>La condivisione di collegamenti al sito è consentita. Citazioni, riassunti e altri utilizzi ammessi dalla legge devono rispettarne i presupposti e i limiti, indicando la fonte e l’autore quando richiesto. Per riproduzioni o riutilizzi ulteriori occorre l’autorizzazione del titolare dei diritti, salvo diversa licenza esplicita.</p>
          <p>La redazione verifica provenienza, crediti e autorizzazioni dei materiali, compresi i diritti delle persone ritratte quando pertinenti. Chi ritenga che un contenuto violi i propri diritti può indicare l’articolo, il materiale contestato, il titolo o la base della richiesta e un recapito. Non inserire documenti e dati eccedenti quelli necessari alla verifica.</p>
          <p><Contact subject="Onirixa — Diritti d’autore e immagini">Richiedi un’autorizzazione o segnala un contenuto →</Contact></p>
        </Section>
        <p className="mt-12 border-t border-border pt-6 font-sans text-sm leading-relaxed text-muted-foreground">Per conoscere il progetto e le sue firme visita la <a className={linkStyle} href="/redazione">pagina della redazione</a>. Per ogni comunicazione: <a className={linkStyle} href={"mailto:" + contact}>{contact}</a>.</p>
      </main>
      <EditorialFooter />
    </div>
  );
}
