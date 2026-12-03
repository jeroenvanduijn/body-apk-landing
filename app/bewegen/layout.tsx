import Image from 'next/image';
import type { Metadata } from 'next';
import '../globals.css';
import './bewegen.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://bodyapk.crossfitleiden.com'),
  title: 'Body-APK in Leiden | Kijk mee met hoe je beweegt',
  description: 'Bekijk samen met coach Jari je houding, ademhaling en manier van lopen. Begin met een gratis telefonische kennismaking.',
  referrer: 'no-referrer',
  alternates: { canonical: '/bewegen' },
  openGraph: {
    title: 'De Body-APK bij CrossFit Leiden',
    description: 'Kijk met Jari naar hoe je beweegt. Plan je gratis belafspraak.',
    url: '/bewegen',
    images: ['/images/loopanalyse.jpg'],
    locale: 'nl_NL',
    type: 'website',
  },
};

export default function BewegenLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body className="bewegen">
        <a className="skip" href="#inhoud">Naar de inhoud</a>
        <header className="mast"><div className="wrap mast-inner">
          <div className="identity"><Image unoptimized src="/icon.png" alt="" width={34} height={34} />CrossFit Leiden</div>
          <span>Marie Diebenplaats 108, Leiden</span>
        </div></header>
        {children}
        <footer className="foot"><div className="wrap foot-inner">
          <div><strong>CrossFit Leiden</strong><br />Marie Diebenplaats 108, 2324 NG Leiden</div>
          <a href="https://www.crossfitleiden.com/nl/privacy" rel="noreferrer">Privacyvoorwaarden</a>
        </div></footer>
      </body>
    </html>
  );
}
