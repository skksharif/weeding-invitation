// src/components/subcomponents/MobileActionBar.jsx

export function MobileActionBar({ onScrollTo, mapsUrl }) {
  return (
    <div className="fixed bottom-4 left-1/2 z-20 w-[min(520px,calc(100%-24px))] -translate-x-1/2 sm:hidden">
      <div className="rounded-2xl bg-[#FFF7E6]/95 backdrop-blur-md shadow-xl border border-[#6B1B2A]/10">
        <div className="grid grid-cols-3 gap-2 p-2">
          <a
            href="#rsvp"
            onClick={onScrollTo('#rsvp')}
            className="rounded-xl bg-[#D4AF37] px-3 py-3 text-center text-xs font-semibold text-[#3d1e1e] focus:outline-none focus:ring-4 focus:ring-[#6B1B2A]/30"
            aria-label="RSVP"
          >
            RSVP
          </a>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl bg-[#6B1B2A] px-3 py-3 text-center text-xs font-semibold text-[#FFF7E6] focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/40"
            aria-label="Map"
          >
            Map
          </a>
          <a
            href="#events"
            onClick={onScrollTo('#events')}
            className="rounded-xl bg-white/80 px-3 py-3 text-center text-xs font-semibold text-[#3d1e1e] border border-[#6B1B2A]/10 focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/35"
            aria-label="Events"
          >
            Events
          </a>
        </div>
      </div>
    </div>
  );
}
