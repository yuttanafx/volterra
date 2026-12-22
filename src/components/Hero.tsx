'use client'

import Link from 'next/link'
import { IBM_Plex_Sans_Thai } from 'next/font/google'
import EnergyPulse from './EnergyPulse'
import { useLanguage } from './LanguageProvider'

const heroFont = IBM_Plex_Sans_Thai({
  subsets: ['thai', 'latin'],
  weight: ['400', '500', '600'],
})

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section
      className={`${heroFont.className} relative z-10 flex flex-col items-center justify-center px-6 pb-24 text-center`}
      // soft halo in the page colour keeps text readable over the photo, in both themes
      style={{
        paddingTop: 'calc(8rem - 40px)',
        textShadow: '0 1px 3px var(--color-ink), 0 0 24px var(--color-ink)',
      }}
    >
      <p className="text-2xl font-semibold tracking-wide text-volt sm:text-3xl animate-fade-rise">
        {t.hero.lines[0][0].text}
      </p>

      <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-snug text-paper sm:text-5xl md:text-6xl md:leading-snug animate-fade-rise">
        {t.hero.lines.slice(1).map((line, i) => (
          <span key={i} className="block">
            <span className={line.some((seg) => 'em' in seg && seg.em) ? 'text-volt' : undefined}>
              {line.map((seg) => seg.text).join(' ')}
            </span>
          </span>
        ))}
      </h1>

      <p className="mt-6 max-w-2xl text-base font-medium leading-loose text-paper sm:text-lg animate-fade-rise-delay">
        {t.hero.paragraph}
      </p>

      <p className="mt-4 text-sm font-medium text-volt animate-fade-rise-delay">{t.hero.eyebrow}</p>

      <div style={{ textShadow: 'none' }} className="mt-10 flex flex-col items-center gap-4 sm:flex-row animate-fade-rise-delay">
        <Link
          href="/environment"
          className="rounded-lg bg-volt px-10 py-4 text-base font-medium text-ink transition-transform duration-200 hover:scale-[1.03]"
        >
          {t.hero.ctaLearnMore}
        </Link>
        <a
          href="https://dealer-customer.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-paper bg-ink px-10 py-4 text-base font-medium text-paper transition-colors duration-200 hover:border-volt hover:text-volt"
        >
          {t.hero.ctaMember}
        </a>
      </div>

      <div className="mt-16">
        <EnergyPulse />
      </div>
    </section>
  )
}
