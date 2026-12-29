import Image from 'next/image';

export type HeroArtName =
  | 'social-media' | 'meta-ads' | 'seo-locale' | 'valbelluna' | 'formazione-ai' | 'geo'
  | 'audit-geo' | 'ai-marketing' | 'automazioni-ai' | 'milano' | 'tesi';

/* Illustrazione delle testate scure: stessa valle, ora e soggetto diversi per pagina.
   Va messa alla fine della <section> (relative, overflow-hidden), con il testo in z-10.
   Computer: a tutta larghezza dietro al testo. Telefono: sotto al testo, senza sovrapporsi. */
export default function HeroArt({ name }: { name: HeroArtName }) {
  const src = `/heroes/${name}.jpg`;
  return (
    <>
      <div className="absolute inset-0 hidden md:block pointer-events-none" aria-hidden>
        <Image src={src} alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: '50% 72%' }} />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(90deg, rgba(20,22,18,0.94) 0%, rgba(20,22,18,0.82) 38%, rgba(20,22,18,0.30) 62%, rgba(20,22,18,0) 80%)' }}
        />
      </div>
      <div className="relative md:hidden -mx-8 -mb-24 mt-14 aspect-[5/4] pointer-events-none" aria-hidden>
        <Image src={src} alt="" fill sizes="(max-width: 768px) 180vw, 1px" className="object-cover" style={{ objectPosition: '86% 60%' }} />
        <div className="absolute inset-x-0 top-0 h-24" style={{ background: 'linear-gradient(180deg, var(--ink), transparent)' }} />
      </div>
    </>
  );
}
