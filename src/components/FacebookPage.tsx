'use client'

import { useLanguage } from './LanguageProvider'

const PAGE_URL = 'https://www.facebook.com/terravolteco/'

export default function FacebookPage() {
  const { lang } = useLanguage()
  const src =
    'https://www.facebook.com/plugins/page.php?' +
    new URLSearchParams({
      href: PAGE_URL,
      tabs: 'timeline',
      width: '340',
      height: '500',
      adapt_container_width: 'true',
      locale: lang === 'th' ? 'th_TH' : 'en_US',
    }).toString()

  return (
    <aside className="w-full max-w-[340px] shrink-0">
      <iframe
        src={src}
        title="Facebook Terravolteco"
        width="100%"
        height={500}
        loading="lazy"
        className="overflow-hidden rounded-2xl border border-line bg-white"
        allow="encrypted-media; clipboard-write; web-share"
      />
      <a
        href={PAGE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-sm font-medium text-paper hover:text-volt"
      >
        Facebook Terravolteco ↗
      </a>
    </aside>
  )
}
