import Image from 'next/image';
import { campaignLink, type PageParams } from '@/lib/booking';

export default function BewegenPage({ searchParams }: { searchParams: PageParams }) {
  const booking = campaignLink('/bewegen/belafspraak', searchParams);
  return (
    <main id="inhoud">
      <section className="hero">
        <div className="wrap split">
          <div className="intro">
            <p className="eyebrow"><span aria-hidden="true" />De Body-APK in Leiden</p>
            <h1>Kijk mee met<br />hoe je beweegt.</h1>
            <p className="lead">Hoe zet je je voet neer? Wat doet je bovenlichaam als je loopt? Samen met coach Jari bekijk je jouw beweging op beeld.</p>
            <a className="cta" href={booking}>Plan mijn gratis belafspraak <span aria-hidden="true">↗</span></a>
            <p className="micro">5 tot 10 minuten gratis met Jari. De Body-APK in de gym kost €220 eenmalig. Ook voor niet-leden.</p>
          </div>
          <figure className="hero-image">
            <Image unoptimized src="/images/loopanalyse.jpg" alt="De voeten van een loper op een loopband, van achteren gefilmd" width={733} height={1100} priority />
            <figcaption>Loopanalyse bij CrossFit Leiden</figcaption>
          </figure>
        </div>
      </section>
      <section className="wrap process">
        <div className="heading"><p className="eyebrow"><span aria-hidden="true" />De bewegingsanalyse</p><h2>Wat zie je tijdens<br />een Body-APK?</h2></div>
        <div className="steps">
          <article><h3>Je houding en ademhaling</h3><p>Jari kijkt hoe je staat en hoe je ademt, in rust en tijdens beweging. Vertel vooral wat je zelf wilt kunnen doen.</p></article>
          <article><h3>Je beweging in slow motion</h3><p>Jari filmt hoe je loopt of rent. Samen kijken jullie de beelden vertraagd terug. Je kunt precies aanwijzen waar je een vraag over hebt.</p></article>
          <article><h3>Een volgende stap voor thuis</h3><p>Na afloop krijg je houdingsfoto’s, videobeelden en een samenvatting met concrete vervolgstappen. Zo kun je alles thuis rustig terugkijken.</p></article>
        </div>
      </section>
      <section className="wrap coach-wrap">
        <div className="coach"><Image unoptimized src="/images/jari.jpg" alt="Coach Jari Jansen" width={500} height={500} loading="lazy" />
          <div><p className="eyebrow">Jari Jansen · Bewegingscoach</p><h2>Eerst even bellen.</h2>
            <p>Jari luistert naar wat jij weer met vertrouwen wilt doen. In 5 tot 10 minuten ontdek je samen of een Body-APK bij je past.</p>
            <p>Wil je daarna langskomen? De analyse duurt 60 tot 90 minuten en kost eenmalig <strong>€220</strong>. Daarna bepaal je zelf of je verder wilt, bijvoorbeeld met Unlock Motion.</p>
            <a className="cta" href={booking}>Plan mijn gratis belafspraak <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </main>
  );
}
