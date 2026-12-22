'use client'

import { useLanguage } from './LanguageProvider'

const VIDEO_URL = '/media/hero-clean-energy.mp4'
const POSTER_URL = '/media/hero-video-poster.jpg'
const PHOTO_URL = '/media/ion-unit.jpg'

export default function VideoShowcase() {
  const { t } = useLanguage()

  return (
    <section className="relative z-10 mx-auto max-w-7xl px-6 pb-20 md:px-8">
      <div>
        <div className="mb-5 text-center">
          <h2 className="font-display text-2xl text-paper sm:text-3xl">{t.video.heading}</h2>
          <p className="mt-2 text-sm text-sage">{t.video.sub}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="glow-card rounded-2xl border border-line bg-surface/40 p-3">
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
              <video
                className="h-full w-full object-cover"
                src={VIDEO_URL}
                poster={POSTER_URL}
                controls
                muted
                loop
                autoPlay
                playsInline
                preload="metadata"
              />
            </div>
          </div>

          <div className="glow-card rounded-2xl border border-line bg-surface/40 p-3">
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
              <img src={PHOTO_URL} alt={t.video.photoAlt} className="h-full w-full object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
