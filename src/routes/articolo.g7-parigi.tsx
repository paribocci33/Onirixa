
import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { EditorialFooter, EditorialHeader } from "@/components/onirixa/editorial-chrome";
import g7Cover from "@/assets/onirixa/g7-parigi-rubio.jpg";

export const Route = createFileRoute("/articolo/g7-parigi")({
  head: () => ({
    meta: [
      { title: "Il G7 di Parigi e il nuovo equilibrio tra Stati Uniti ed Europa — ONIRIXA" },
      { name: "description", content: "Dall'Ucraina al Medio Oriente, i ministri degli Esteri delle principali democrazie industrializzate si riuniscono nella capitale francese per cercare una posizione comune sulle grandi crisi internazionali." },
      { property: "og:title", content: "Il G7 di Parigi e il nuovo equilibrio tra Stati Uniti ed Europa" },
      { property: "og:description", content: "Il G7 di Parigi mette alla prova la capacità di Stati Uniti ed Europa di trovare una posizione comune sulle grandi crisi internazionali." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArticoloG7Parigi,
});

const paragraphGroups: { heading?: string; paragraphs: string[] }[] = [
  {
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

      <main className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
        <div className="border-b border-border py-5 font-sans text-[10px] uppercase tracking-wide text-muted-foreground">
          <Link to="/" className="transition-colors hover:text-foreground">← Homepage</Link>
        </div>

        <article>
          <header className="pt-12 sm:pt-20">
            <p className="font-sans text-[11px] uppercase tracking-wide text-muted-foreground">
              Esteri <span className="mx-2">·</span> 9 novembre 2026 <span className="mx-2">·</span> 3 min di lettura
            </p>

            <h1 className="mt-5 text-balance font-display text-[clamp(2.5rem,7vw,4.6rem)] font-bold leading-[1.08]">
              Il G7 di Parigi e il nuovo equilibrio tra Stati Uniti ed Europa
            </h1>

            <p className="mt-7 font-sans text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Dall'Ucraina al Medio Oriente, i ministri degli Esteri delle principali democrazie industrializzate si riuniscono nella capitale francese per cercare una posizione comune sulle grandi crisi internazionali.
            </p>

            <p className="mt-6 font-sans text-xs text-muted-foreground">
              Di Anselmo Paribocci
            </p>
          </header>

          <figure className="mt-10">
            <img
              src={g7Cover}
              alt="Marco Rubio incontra il ministro degli Esteri tedesco Johann Wadephul durante il G7 di Parigi"
              className="h-auto w-full"
            />

            <figcaption className="mt-3 font-sans text-xs text-muted-foreground">
              Marco Rubio incontra Johann Wadephul durante il G7 di Parigi, 9 novembre 2026. Foto: Freddie Everett / U.S. Department of State.
            </figcaption>
          </figure>

          <div className="mx-auto mt-12 max-w-2xl space-y-6 font-display text-[17px] leading-[1.85] sm:text-[18px]">
            {paragraphGroups.map((group, groupIndex) => (
              <div key={group.heading ?? `intro-${groupIndex}`}>
                {group.heading && (
                  <h2 className="mb-5 mt-12 border-t border-border pt-8 font-display text-[26px] font-bold leading-tight sm:text-[30px]">
                    {group.heading}
                  </h2>
                )}

                {group.paragraphs.map((paragraph, paragraphIndex) => (
                  <p
                    key={paragraphIndex}
                    className={
                      groupIndex === 0 && paragraphIndex === 0
                        ? "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-display first-letter:text-[54px] first-letter:font-bold first-letter:leading-[0.85]"
                        : undefined
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-14 border-t border-foreground pt-5 font-sans text-[10px] uppercase tracking-wide text-muted-foreground">
            <p>
              Immagine di copertina: Freddie Everett / U.S. Department of State. Pubblico dominio, via Wikimedia Commons.
            </p>

            <div className="mt-5 flex items-center justify-between">
              <span>Anselmo Paribocci</span>

              <Link to="/" className="transition-colors hover:text-foreground">
                Torna alla homepage →
              </Link>
            </div>
          </div>
        </article>
      </main>

      <EditorialFooter />
    </div>
  );
}
