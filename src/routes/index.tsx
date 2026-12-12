
import { createFileRoute, Link } from "@tanstack/react-router";
import aiCover from "@/assets/onirixa/ai-reader-cover.jpg";
import bocciataCover from "@/assets/onirixa/la-bocciata-cover.jpeg";
import icecubeCover from "@/assets/onirixa/icecube-south-pole.jpg";
import trumpPutinCover from "@/assets/onirixa/trump-putin-alaska.jpg";
import g7Cover from "@/assets/onirixa/g7-parigi-rubio.jpg";
import paraguayCover from "@/assets/onirixa/paraguay-tanques.jpg";
import { EditorialFooter, EditorialHeader } from "@/components/onirixa/editorial-chrome";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ONIRIXA — Idee sul presente" },
      {
        name: "description",
        content:
          "ONIRIXA è una rivista editoriale indipendente dedicata a società, tecnologia, lavoro, Milano e cultura.",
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

type Article = {
  id?: string;
  category: string;
  date: string;
  publishedAt: string;
  title: string;
  excerpt: string;
  href?:
    | "/articolo/la-bocciata"
    | "/articolo/corsa-ai-conto"
    | "/articolo/nobel-halzen"
    | "/articolo/trump-diesel-russo"
    | "/articolo/francia-spesa-pubblica"
    | "/articolo/gli-studenti-hanno-vinto"
    | "/articolo/paraguay-nel-caos"
    | "/articolo/g7-parigi";
  cover?: string;
  coverAlt?: string;
  readingTime?: string;
  author?: string;
};

// Add new articles here with an ISO publication date; the newest automatically leads the home.
const articles: Article[] = [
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
    coverAlt: "Marco Rubio incontra Johann Wadephul durante il G7 di Parigi",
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
