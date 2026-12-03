import type { Metadata } from 'next';
import { BOOKING_URL, campaignLink, type PageParams } from '@/lib/booking';

export const metadata: Metadata = {
  title: 'Plan je gratis belafspraak met Jari | CrossFit Leiden',
  description: 'Kies een tijd voor een telefonisch gesprek van 5 tot 10 minuten met coach Jari.',
  alternates: { canonical: '/bewegen/belafspraak' },
  robots: { index: false, follow: true },
};

export default function BelafspraakPage({ searchParams }: { searchParams: PageParams }) {
  const calendar = campaignLink(BOOKING_URL, searchParams);
  return (
    <main id="inhoud" className="wrap booking">
      <a className="back" href={campaignLink('/bewegen', searchParams)}>← Terug naar de Body-APK</a>
      <p className="eyebrow"><span aria-hidden="true" />Telefonische kennismaking</p>
      <h1>Kies je belmoment<br />met Jari.</h1>
      <p className="lead">Kies een dag en tijd in de agenda. Jari belt je op het nummer dat je invult. Het gesprek duurt 5 tot 10 minuten en is gratis en vrijblijvend.</p>
      <a className="cta" href={calendar} rel="noreferrer">Open de belagenda <span aria-hidden="true">↗</span></a>
      {searchParams.agenda === '1' ? (
        <section id="agenda" className="calendar"><h2>Beschikbare tijden</h2>
          <iframe title="Beschikbare belmomenten met Jari" src={calendar} referrerPolicy="no-referrer" />
        </section>
      ) : (
        <p><a className="secondary" href={campaignLink('/bewegen/belafspraak', searchParams, true) + '#agenda'}>Toon de agenda op deze pagina</a></p>
      )}
      <p className="help">Kom je er niet uit? Bel ons op <a href="tel:+31712340477">071 234 0477</a>.</p>
    </main>
  );
}
