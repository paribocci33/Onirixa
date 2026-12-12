
import { createFileRoute, Link } from "@tanstack/react-router";
import { EditorialFooter, EditorialHeader } from "@/components/onirixa/editorial-chrome";
import g7Cover from "@/assets/onirixa/g7-parigi-rubio.jpg";

export const Route = createFileRoute("/articolo/g7-parigi")({
  head: () => ({
    meta: [
      {
        title: "Il G7 di Parigi e il nuovo equilibrio tra Stati Uniti ed Europa — ONIRIXA",
      },
      {
        name: "description",
        content:
          "Dall'Ucraina al Medio Oriente, i ministri degli Esteri delle principali democrazie industrializzate si riuniscono a Parigi per cercare una posizione comune sulle grandi crisi internazionali.",
      },
      {
        property: "og:title",
        content:
          "Il G7 di Parigi e il nuovo equilibrio tra Stati Uniti ed Europa",
      },
      {
        property: "og:description",
        content:
          "Dall'Ucraina al Medio Oriente, il G7 di Parigi mette alla prova la capacità di Stati Uniti ed Europa di trovare una posizione comune.",
      },
      {
        property: "og:type",
        content: "article",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],
  }),
  component: ArticoloG7Parigi,
});

const sections = [
  {
    heading: "Un tavolo, molte crisi",
    paragraphs: [
      "Parigi torna a essere uno dei centri della diplomazia internazionale. Il 9 e 10 novembre 2026 i ministri degli Esteri del G7 si riuniscono nella capitale francese, sotto la presidenza di turno della Francia, per affrontare alcuni dei dossier più delicati dello scenario internazionale.",
      "Sul tavolo ci sono la guerra in Ucraina, la situazione in Medio Oriente, le crisi africane e le tensioni nell'Indo-Pacifico. Temi diversi, ma legati da una questione comune: quanto è ancora possibile costruire una risposta condivisa tra le principali democrazie industrializzate?",
    ],
  },
  {
    heading: "L'Ucraina e il rapporto transatlantico",
    paragraphs: [
      "La guerra in Ucraina resta uno dei principali banchi di prova per il G7. Per i governi europei, il sostegno a Kiev continua a essere una questione di sicurezza continentale. Per Washington, il conflitto si inserisce in una strategia internazionale più ampia, nella quale le priorità americane non coincidono necessariamente con quelle degli alleati europei.",
      "Il punto non è soltanto mantenere una posizione comune sulla guerra, ma capire quali strumenti politici, economici e diplomatici possano sostenerla nel tempo. È su questo terreno che le differenze tra le due sponde dell'Atlantico rischiano di diventare più evidenti.",
    ],
  },
  {
    heading: "Dal Medio Oriente all'Africa",
    paragraphs: [
      "Il confronto non si esaurisce con l'Ucraina. La situazione in Medio Oriente continua a mettere alla prova la diplomazia occidentale, tra sicurezza regionale, crisi umanitarie e ricerca di una prospettiva politica stabile.",
      "Anche il continente africano occupa uno spazio importante nell'agenda internazionale. Sudan e Corno d'Africa rappresentano aree nelle quali instabilità politica, conflitti e competizione tra attori esterni si intrecciano. Per il G7, affrontare questi dossier significa misurarsi con un ordine internazionale sempre meno riconducibile alle tradizionali alleanze.",
    ],
  },
  {
    heading: "L'Europa tra autonomia e alleanza",
    paragraphs: [
      "Per la Francia e per gli altri Paesi europei, l'incontro rappresenta un'occasione per riaffermare il peso diplomatico dell'Unione e dei suoi principali Stati membri. Ma parlare di autonomia strategica europea non significa necessariamente prendere le distanze dagli Stati Uniti.",
      "La questione è piuttosto capire quanto l'Europa sia in grado di contribuire alle decisioni internazionali con una posizione riconoscibile, senza dipendere interamente dalle priorità di Washington. Un obiettivo che richiede risorse, coordinamento politico e una maggiore capacità di iniziativa.",
    ],
  },
  {
    heading: "La prova della diplomazia",
    paragraphs: [
      "Il G7 non è un organismo capace di imporre decisioni ai propri membri. La sua forza risiede nella possibilità di coordinare le principali economie avanzate e di costruire un orientamento comune sui grandi temi internazionali.",
      "Da Parigi non ci si può aspettare una soluzione immediata alle crisi in corso. Il risultato più significativo sarà capire se Stati Uniti ed Europa riescano ancora a riconoscere interessi condivisi, pur partendo da priorità differenti. In un mondo sempre più frammentato, anche mantenere aperto questo dialogo rappresenta una forma di politica estera.",
    ],
  },
];

function ArticoloG7Parigi() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <EditorialHeader compact />

      <main className="mx-auto w-full max-w-4xl px-5 pb-20 pt-10 md:px-8">
        <article>
          <div className="mb-6 font-sans text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Esteri
          </div>

          <h1 className="font-serif text-4xl leading-tight tracking-tight md:text-6xl">
            Il G7 di Parigi e il nuovo equilibrio tra Stati Uniti ed Europa
          </h1>

          <p className="mt-6 max-w-3xl font-serif text-xl leading-relaxed text-muted-foreground md:text-2xl">
            Dall'Ucraina al Medio Oriente, i ministri degli Esteri delle
            principali democrazie industrializzate si riuniscono nella capitale
            francese per cercare una posizione comune sulle grandi crisi
            internazionali.
          </p>

          <div className="mt-8 border-y border-border py-4 font-sans text-sm text-muted-foreground">
            <span>9 novembre 2026</span>
            <span className="mx-3">·</span>
            <span>Di Anselmo Paribocci</span>
          </div>

          <figure className="mt-8">
            <img
              src={g7Cover}
              alt="Marco Rubio incontra il ministro degli Esteri tedesco Johann Wadephul durante il G7 di Parigi"
              className="h-auto w-full"
            />

            <figcaption className="mt-3 font-sans text-xs text-muted-foreground">
              Marco Rubio incontra Johann Wadephul durante il G7 di Parigi,
              9 novembre 2026. Foto: Freddie Everett / U.S. Department of State.
            </figcaption>
          </figure>

          <div className="mx-auto mt-12 max-w-3xl">
            {sections.map((section, index) => (
              <section key={section.heading} className="mb-10">
                {section.heading && (
                  <h2 className="mb-5 font-serif text-2xl md:text-3xl">
                    {section.heading}
                  </h2>
                )}

                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p
                    key={paragraphIndex}
                    className={`mb-5 font-serif text-lg leading-[1.85] ${
                      index === 0 && paragraphIndex === 0
                        ? "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:text-6xl first-letter:leading-none"
                        : ""
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-14 border-t border-border pt-6">
            <p className="font-sans text-sm text-muted-foreground">
              Testo di Anselmo Paribocci
            </p>

            <p className="mt-2 font-sans text-xs text-muted-foreground">
              Foto: Freddie Everett / U.S. Department of State.
              Immagine di pubblico dominio, via Wikimedia Commons.
            </p>
          </div>
        </article>

        <div className="mt-12 border-t border-border pt-6">
          <Link
            to="/"
            className="font-sans text-sm underline underline-offset-4"
          >
            ← Torna alla homepage
          </Link>
        </div>
      </main>

      <EditorialFooter />
    </div>
  );
}
