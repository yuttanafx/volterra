// Static still image background (replaces the previous looping video).
// Swap the file in /public/media/ to change the picture.
const IMAGE_URL = '/media/hero-clean-energy.jpg'

export default function VideoBackground() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-ink">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={IMAGE_URL}
        alt=""
        aria-hidden="true"
        className="h-full w-full object-cover"
      />
      {/* dark gradient wash so light UI reads on any picture */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/40 to-ink" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
    </div>
  )
}
