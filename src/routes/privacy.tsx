import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { EditorialHeader, EditorialFooter } from "@/components/onirixa/editorial-chrome";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy e cookie — ONIRIXA" },
    { name: "description", content: "Informativa sul trattamento dei dati personali e sull'utilizzo dei cookie di Onirixa." },
    { property: "og:title", content: "Privacy e cookie — ONIRIXA" },
    { name: "referrer", content: "no-referrer" },
  ] }),
  component: PrivacyPage,
});

const linkStyle = "underline underline-offset-4 hover:text-accent break-words";
const email = <a className={linkStyle} href="mailto:redazione@onirixa.it">redazione@onirixa.it</a>;

function PolicySection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8 border-t border-border pt-7 mt-9" aria-labelledby={id + "-title"}>
      <h2 id={id + "-title"} className="font-display text-xl sm:text-2xl font-bold leading-tight">{title}</h2>
      <div className="mt-4 space-y-4 font-sans text-[15px] sm:text-base leading-relaxed text-foreground">{children}</div>
    </section>
  );
}

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <EditorialHeader compact />
      <main className="mx-auto max-w-3xl px-5 pb-20 pt-10 sm:px-8 sm:pt-16">
        <Link to="/" className="font-sans text-xs uppercase tracking-wide text-muted-foreground hover:text-foreground">← Homepage</Link>
        <h1 className="mt-7 font-display text-4xl sm:text-5xl font-bold leading-tight">Privacy e cookie</h1>
        <p className="mt-5 font-sans text-sm text-muted-foreground">Ultimo aggiornamento: <time dateTime="2026-12-26">26 dicembre 2026</time></p>
        <p className="mt-6 font-sans text-base leading-relaxed">Questa informativa descrive il trattamento dei dati personali dei visitatori di www.onirixa.it, ai sensi del Regolamento (UE) 2016/679 (GDPR) e della normativa italiana applicabile. Onirixa è una rivista indipendente, accessibile senza registrazione.</p>
        <nav className="mt-7 flex flex-wrap gap-x-6 gap-y-3 font-sans text-sm" aria-label="Informative">
          <a className={linkStyle} href="#privacy">Privacy</a>
          <a className={linkStyle} href="#diritti">Diritti</a>
          <a className={linkStyle} href="#cookie">Cookie</a>
        </nav>

        <PolicySection id="privacy" title="Titolare del trattamento">
          <p>Il titolare del trattamento è <strong>Filippo Bocciolesi</strong>, gestore di Onirixa in qualità di persona fisica. Il recapito ufficiale per informazioni sul trattamento dei dati personali, richieste relative alla privacy e per l’esercizio dei diritti è {email}.</p>
        </PolicySection>
        <PolicySection id="dati" title="Dati trattati e finalità">
          <p><strong>Dati di navigazione.</strong> Quando si visita il sito, i sistemi che ne consentono il funzionamento possono trattare informazioni tecniche, quali indirizzo IP, data e ora della richiesta, indirizzo della pagina richiesta, informazioni sul browser e sul dispositivo, codici di risposta ed eventuali errori. Questi dati sono necessari per erogare le pagine, garantire continuità, sicurezza e prevenzione degli abusi e svolgere attività di diagnostica. La base giuridica è il legittimo interesse del titolare a fornire e proteggere il sito (art. 6, par. 1, lett. f, GDPR); ove necessario, l'adempimento di obblighi di legge (lett. c).</p>
          <p><strong>Dati forniti volontariamente.</strong> Chi scrive alla redazione comunica il proprio indirizzo email ed eventualmente nome, recapiti, testo del messaggio e allegati. I dati sono trattati per rispondere, gestire le richieste e dare seguito alle comunicazioni (legittimo interesse, art. 6, par. 1, lett. f; se pertinente, esecuzione di misure contrattuali o precontrattuali richieste dall'interessato, lett. b). Non è necessario fornire tali informazioni per leggere gli articoli; senza un recapito adeguato potrebbe non essere possibile rispondere. Si invita a non inviare dati personali di terzi o informazioni particolarmente riservate se non pertinenti.</p>
          <p><strong>Area editoriale riservata.</strong> Il pannello di amministrazione è riservato al titolare. I dati editoriali di lavoro, comprese le bozze e le eventuali immagini, sono conservati in un archivio privato di Vercel, accessibile solo tramite il server autorizzato; al pubblico sono trasmessi esclusivamente i contenuti destinati alla pubblicazione. L’accesso e la gestione dell’area avvengono per finalità di sicurezza e organizzazione editoriale. Non viene richiesto alcun account ai lettori.</p>
          <p><strong>Nessuna profilazione.</strong> Per la lettura del sito non sono richiesti account. Non sono al momento disponibili newsletter o commenti. Il sito non usa pubblicità personalizzata né strumenti di analisi delle visite e non adotta decisioni automatizzate con effetti giuridici o analogamente significativi.</p>
        </PolicySection>
        <PolicySection id="destinatari" title="Destinatari e trasferimenti internazionali">
          <p>Il sito è ospitato su Vercel, Inc., fornitore dell'infrastruttura tecnica, il quale può trattare dati di navigazione per erogazione, sicurezza e diagnostica. I dati necessari a gestire la corrispondenza possono essere trattati da OVHcloud, fornitore della casella email della redazione, e da eventuali soggetti autorizzati o fornitori tecnici indispensabili. I dati possono essere comunicati alle autorità quando richiesto dalla legge. Non vengono venduti a fini commerciali.</p>
          <p>Il servizio di hosting può comportare il trattamento di dati anche al di fuori dello Spazio economico europeo. Per i trasferimenti soggetti al GDPR, si applicano le garanzie previste dal capo V del Regolamento, secondo gli strumenti applicabili al fornitore; l'accordo sul trattamento dei dati di Vercel prevede, ove applicabili, le clausole contrattuali standard della Commissione europea. Per informazioni: <a className={linkStyle} href="https://vercel.com/legal/dpa" target="_blank" rel="noopener noreferrer">accordo sul trattamento dei dati</a> e <a className={linkStyle} href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer">informativa Vercel</a>. È possibile rivolgersi al titolare per informazioni e copia delle garanzie pertinenti.</p>
        </PolicySection>
        <PolicySection id="conservazione" title="Conservazione dei dati">
          <p>I dati tecnici sono conservati per i tempi necessari al funzionamento, alla sicurezza e alla risoluzione di problemi del sito. I log dell'infrastruttura seguono i periodi di conservazione previsti dal piano di hosting e dalle funzioni di sicurezza utilizzate. Vercel pubblica i periodi di disponibilità dei log di esecuzione nella propria <a className={linkStyle} href="https://vercel.com/docs/logs/runtime" target="_blank" rel="noopener noreferrer">documentazione</a>.</p>
          <p>Le comunicazioni via email sono conservate per il tempo necessario a gestire la richiesta e il suo eventuale seguito; successivamente per il periodo strettamente necessario a tutelare diritti o adempiere obblighi giuridici, ove applicabili. Al termine, i dati sono cancellati o resi anonimi quando possibile.</p>
        </PolicySection>
        <PolicySection id="diritti" title="I tuoi diritti">
          <p>Nei limiti e alle condizioni previste dagli artt. 15–22 del GDPR, l'interessato può chiedere accesso, rettifica, cancellazione e limitazione del trattamento, esercitare il diritto di opposizione al trattamento basato sul legittimo interesse e richiedere la portabilità ove applicabile. Qualora un trattamento sia fondato sul consenso, è possibile revocarlo senza pregiudicare la liceità del trattamento precedente.</p>
          <p>Per esercitare i diritti, scrivere a {email}. La richiesta sarà gestita nei termini previsti dall'art. 12 GDPR; se necessario, il titolare potrà chiedere informazioni proporzionate per verificare l'identità di chi la presenta.</p>
          <p>È inoltre possibile proporre reclamo al <a className={linkStyle} href="https://www.garanteprivacy.it/" target="_blank" rel="noopener noreferrer">Garante per la protezione dei dati personali</a>, o a un'altra autorità competente, e ricorrere all'autorità giudiziaria.</p>
          <p>Le richieste relative a contenuti giornalistici, rettifiche, testimonianze o immagini possono essere inoltrate allo stesso indirizzo; saranno valutate tenendo conto anche delle norme sulla libertà di espressione e informazione e delle garanzie previste per l'attività giornalistica.</p>
        </PolicySection>
        <PolicySection id="cookie" title="Cookie Policy">
          <p>I cookie sono piccoli file che possono essere memorizzati sul dispositivo durante la navigazione. Esistono anche tecnologie analoghe per salvare informazioni o riconoscere un dispositivo.</p>
          <p><strong>Configurazione attuale.</strong> Onirixa non installa cookie di profilazione o pubblicitari e non integra servizi di analisi delle visite. Eventuali strumenti strettamente necessari utilizzati dall'infrastruttura di hosting per il corretto funzionamento e la sicurezza non sono impiegati da Onirixa per finalità di marketing o profilazione. I cookie tecnici necessari non richiedono il consenso ai sensi dell'art. 122 del Codice Privacy e delle indicazioni del Garante.</p>
          <p><strong>Cookie dell’area riservata.</strong> Solo dopo l’accesso al pannello editoriale viene impostato il cookie tecnico onirixa_editor_session, necessario per autenticare la sessione. È limitato al percorso /admin, protetto e ha durata massima di un’ora; viene cancellato al logout. Non è utilizzato per analizzare la navigazione dei lettori o per la profilazione.</p>
          <p><strong>Consenso e preferenze.</strong> Non è presente un banner di consenso per cookie non necessari perché, nella configurazione editoriale attuale, tali strumenti non sono installati. È possibile controllare i cookie e le altre informazioni memorizzate tramite le impostazioni del proprio browser. Il blocco di strumenti strettamente necessari potrebbe influire sul funzionamento di alcuni servizi.</p>
          <p><strong>Collegamenti esterni.</strong> Gli articoli e il footer possono contenere link a fonti, social network e altri siti. Tali servizi sono raggiunti solo quando l'utente sceglie di aprire il collegamento e applicano le proprie informative. Onirixa non incorpora widget social di tracciamento; i caratteri del sito non vengono richiesti automaticamente a servizi esterni.</p>
          <p>Se in futuro saranno introdotti strumenti non strettamente necessari, l'informativa sarà aggiornata e, ove richiesto, il consenso sarà acquisito prima della loro attivazione, con possibilità di rifiuto e successiva revoca.</p>
        </PolicySection>
        <PolicySection id="aggiornamenti" title="Aggiornamenti e contatti">
          <p>Questa informativa può essere aggiornata in caso di modifiche al sito, ai servizi utilizzati o agli obblighi applicabili. La data di revisione è indicata all'inizio della pagina. Per qualunque chiarimento: {email}.</p>
        </PolicySection>
      </main>
      <EditorialFooter />
    </div>
  );
}
