
import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  EditorialFooter,
  EditorialHeader,
} from "@/components/onirixa/editorial-chrome";
import paraguayCover from "@/assets/onirixa/paraguay-tanques.jpg";

const sources = {
  reuters:
    "https://www.reuters.com/business/finance/how-digital-banks-collapse-toppled-paraguays-president-2026-11-08/",
  ap: "https://apnews.com/article/paraguay-president-pena-ueno-bank-0a3cddd03f9fb36c870fa3117aeeb4ac",
  guardianResignation:
    "https://www.theguardian.com/world/2026/nov/05/paraguay-president-santiago-pena-resigns",
  guardianProtests:
    "https://www.theguardian.com/world/2026/nov/07/paraguay-ueno-bank-collapse-santiago-pena",
  outlook:
    "https://www.outlookindia.com/international/in-photos-protests-and-political-turmoil-in-paraguay-after-ueno-bank-collapse",
  oneindia:
    "https://www.oneindia.com/international/bank-collapse-public-fury-and-impeachment-how-paraguay-president-santiago-penas-government-fell-i-8252443.html",
  amnesty:
    "https://www.amnesty.org/en/latest/news/2026/11/paraguay-la-crisis-institucional-exige-respuestas-centradas-en-los-derechos-humanos/",
};

function Sources({ items }: { items: string[] }) {
  const labels: Record<string, string> = {
    [sources.reuters]: "Reuters",
    [sources.ap]: "AP News",
    [sources.guardianResignation]: "The Guardian",
    [sources.guardianProtests]: "The Guardian",
    [sources.outlook]: "Outlook India",
    [sources.oneindia]: "Oneindia",
    [sources.amnesty]: "Amnesty International",
  };

  return (
    <span className="text-sm text-neutral-500">
      {" "}
      {items.map((url, index) => (
        <span key={`${url}-${index}`}>
          {index > 0 && ", "}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-neutral-400 underline-offset-2 hover:text-neutral-900"
          >
            {labels[url] ?? "Fonte"}
          </a>
        </span>
      ))}
    </span>
  );
}

const paragraphs: ReactNode[] = [
  <>
    <strong>Asunción</strong> – Il Paraguay sta vivendo una delle più gravi crisi
    politiche ed economiche della sua storia recente. Al centro della vicenda
    c'è il collasso di Santiago Peña, presidente del Paese fino a pochi giorni
    fa, travolto dallo scandalo legato alla banca digitale Ueno Bank, il cui
    fallimento ha congelato i risparmi di milioni di cittadini.
    <Sources items={[sources.reuters, sources.ap]} />
  </>,
  <>
    La crisi è esplosa all'inizio della settimana quando la banca centrale
    paraguayana ha disposto l'amministrazione straordinaria di Ueno Bank,
    rilevando gravi problemi di solvibilità. Il provvedimento ha bloccato
    l'accesso ai conti correnti di circa tre milioni di clienti, quasi la metà
    della popolazione del Paese.
    <Sources
      items={[sources.reuters, sources.guardianResignation]}
    />
  </>,
  <>
    Le conseguenze sono state immediate. Lunghe code si sono formate davanti
    agli sportelli, mentre migliaia di cittadini sono scesi in piazza nella
    capitale Asunción e in altre città chiedendo il ritorno dei propri risparmi
    e l'accertamento delle responsabilità politiche.
    <Sources
      items={[
        sources.guardianResignation,
        sources.guardianProtests,
        sources.outlook,
      ]}
    />
  </>,
  <>
    Le proteste hanno rapidamente assunto una dimensione politica. L'opposizione
    e parte della stessa maggioranza hanno accusato il presidente Santiago Peña
    di aver favorito la crescita dell'istituto bancario, con cui aveva avuto in
    passato legami societari. Le accuse riguardano presunti conflitti
    d'interesse e una vigilanza insufficiente da parte delle autorità
    finanziarie.
    <Sources
      items={[sources.guardianResignation, sources.reuters]}
    />
  </>,
  <>
    Sotto la pressione delle manifestazioni e dell'impeachment avviato dal
    Congresso, Peña ha annunciato le proprie dimissioni, dichiarando di voler
    preservare la stabilità istituzionale del Paese. Tuttavia il Parlamento ha
    deciso di procedere comunque con la sua destituzione formale, aprendo la
    strada a un'inchiesta giudiziaria.
    <Sources
      items={[
        sources.guardianResignation,
        sources.oneindia,
        sources.ap,
      ]}
    />
  </>,
  <>
    Nelle ore successive, la magistratura ha disposto provvedimenti nei
    confronti dell'ex presidente e di altri ex dirigenti delle istituzioni
    finanziarie coinvolte. Anche l'ex governatore della banca centrale è finito
    sotto indagine nell'ambito delle verifiche sul dissesto dell'istituto.
    <Sources items={[sources.reuters, sources.ap]} />
  </>,
  <>
    A guidare il Paese è ora il vicepresidente Pedro Alliana, chiamato a gestire
    una situazione estremamente delicata. Le autorità stanno lavorando per
    garantire il rimborso dei depositanti e per evitare un contagio al resto del
    sistema finanziario nazionale.
    <Sources items={[sources.ap, sources.reuters]} />
  </>,
  <>
    Nel frattempo il clima resta teso. Organizzazioni per i diritti umani e
    osservatori internazionali chiedono trasparenza nelle indagini, tutela dei
    risparmiatori e rispetto del diritto alla protesta pacifica. Molti
    paraguayani attendono ancora di sapere se e quando potranno recuperare
    integralmente i propri risparmi.
    <Sources items={[sources.amnesty]} />
  </>,
  <>
    Per il Paraguay, considerato negli ultimi anni uno dei Paesi più stabili del
    Sud America, la crisi rappresenta un duro colpo alla fiducia nelle
    istituzioni e potrebbe segnare una svolta politica destinata ad avere
    effetti ben oltre l'emergenza bancaria che l'ha originata.
    <Sources
      items={[sources.reuters, sources.guardianResignation]}
    />
  </>,
];

function ParaguayArticle() {
  return (
    <>
      <EditorialHeader compact />

      <main className="mx-auto max-w-3xl px-5 pb-20 pt-10 sm:px-8">
        <div className="mb-5">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            La bocciata
          </span>
          <span className="mx-2 text-neutral-300">/</span>
          <span className="text-xs text-neutral-500">
            Rubrica del direttore
          </span>
        </div>

        <header className="mb-8">
          <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-neutral-500">
            <time dateTime="2026-11-09">9 novembre 2026</time>
            <span>·</span>
            <span>4 min di lettura</span>
          </div>

          <h1 className="mb-5 text-4xl font-bold leading-[1.08] tracking-tight text-neutral-950 sm:text-5xl">
            Paraguay nel caos: crolla la banca Ueno, cade il presidente Peña
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-neutral-600 sm:text-xl">
            Il collasso di Ueno Bank travolge il sistema politico paraguayano:
            milioni di risparmiatori senza accesso ai propri conti, proteste
            nelle piazze e le dimissioni del presidente Santiago Peña.
          </p>
        </header>

        <figure className="mb-9">
          <img
            src={paraguayCover}
            alt="Un mezzo militare sfila durante le celebrazioni per l'insediamento del presidente Santiago Peña in Paraguay, il 16 agosto 2023."
            className="h-auto w-full object-cover"
          />
          <figcaption className="mt-2 text-xs leading-relaxed text-neutral-500">
            Foto: Shufu Liu / Office of the President, Republic of China
            (Taiwan) — Tanques Paraguayos.jpg —{" "}
            <a
              href="https://creativecommons.org/licenses/by/2.0"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-neutral-800"
            >
              CC BY 2.0
            </a>
          </figcaption>
        </figure>

        <article className="article-content space-y-6 text-[17px] leading-[1.85] text-neutral-800">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </article>

        <blockquote className="my-10 border-l-2 border-neutral-900 py-2 pl-6">
          <p className="text-2xl font-medium leading-snug tracking-tight text-neutral-900">
            Una crisi bancaria può diventare una crisi istituzionale. In
            Paraguay, le due cose sembrano ormai impossibili da separare.
          </p>
        </blockquote>

        <div className="mt-12 border-t border-neutral-200 pt-6">
          <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
            Fonti
          </p>
          <ul className="mt-3 space-y-2 text-sm text-neutral-600">
            <li>
              <a href={sources.reuters} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                Reuters
              </a>
            </li>
            <li>
              <a href={sources.ap} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                Associated Press
              </a>
            </li>
            <li>
              <a href={sources.guardianResignation} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                The Guardian – Dimissioni
              </a>
            </li>
            <li>
              <a href={sources.guardianProtests} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                The Guardian – Proteste
              </a>
            </li>
            <li>
              <a href={sources.outlook} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                Outlook India
              </a>
            </li>
            <li>
              <a href={sources.oneindia} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                Oneindia
              </a>
            </li>
            <li>
              <a href={sources.amnesty} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                Amnesty International
              </a>
            </li>
          </ul>
        </div>
      </main>

      <EditorialFooter />
    </>
  );
}

export const Route = createFileRoute("/articolo/paraguay-nel-caos")({
  head: () => ({
    meta: [
      {
        title: "Paraguay nel caos: crolla la banca Ueno, cade il presidente Peña | Onirixa",
      },
      {
        name: "description",
        content:
          "Il collasso di Ueno Bank, le proteste in Paraguay e le dimissioni del presidente Santiago Peña.",
      },
      {
        property: "og:title",
        content:
          "Paraguay nel caos: crolla la banca Ueno, cade il presidente Peña",
      },
      {
        property: "og:description",
        content:
          "La crisi bancaria travolge il sistema politico paraguayano.",
      },
      {
        property: "og:type",
        content: "article",
      },
    ],
  }),
  component: ParaguayArticle,
});
