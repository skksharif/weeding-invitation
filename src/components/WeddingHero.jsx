import React from "react";

// Hooks
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";
import { useCountdown } from "./hooks/useCountdown";
import { useEnvelopeIntro } from "./hooks/useEnvelopeIntro";

// Subcomponents
import { EnvelopeIntro } from "./subcomponents/EnvelopeIntro";
import { CountdownSection } from "./subcomponents/CountdownSection";

// Styles
import { getCSSStyles } from "./styles/weddingHeroStyles";

export default function WeddingHero({
  groomName = "Groom Name",
  brideName = "Bride Name",
  monogram = "S ♥ R",
  muhuratISO = "2026-03-10T09:45:00+05:30",
  weddingDateText = "10th March 2026",
  venueText = "Venue name, City",
  mapsUrl = "https://maps.google.com",
  backgroundImage = "/bg3.png",
  backgroundVideo = "/bgvideo.mp4",
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const countdown = useCountdown(muhuratISO);
  const { showIntro, introPhase } = useEnvelopeIntro(prefersReducedMotion);

  return (
    <section
      id="home"
      aria-label="Wedding invitation hero"
      className="relative min-h-screen w-full overflow-hidden"
    >
      {/* Background Video */}
      {backgroundVideo && (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            objectPosition: 'left center'
          }}
        >
          <source src={backgroundVideo} type="video/mp4" />
        </video>
      )}

      {/* Fallback Background Image */}
      {!backgroundVideo && (
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        />
      )}


      {/* 1) Intro Overlay */}
      <EnvelopeIntro
        showIntro={showIntro}
        introPhase={introPhase}
        groomName={groomName}
        brideName={brideName}
      />

      {/* 2) Foreground Content */}
      <div 
        className="relative z-10 flex min-h-screen items-center justify-center px-4 py-16"
        style={{
          animation: 'fadeInContent 1s ease-out 0.5s both',
        }}
      >
        <div className="w-full max-w-4xl">
          {/* Modern Card Frame */}
          <div className="relative p-[1px]">
            <div className="relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none" />

              <div className="relative px-6 py-10 sm:px-10 sm:py-12">
                {/* Blessing */}
                <p 
                  className="font-elegant text-center text-xs sm:text-sm md:text-base tracking-wider text-[#3d1e1e]/80 font-light italic"
                  style={{
                    animation: 'fadeInUp 0.8s ease-out 0.6s both',
                  }}
                >
                  With the blessings of our families
                </p>

                {/* Title */}
                <div 
                  className="mt-4 text-center"
                  style={{
                    animation: 'fadeInUp 0.8s ease-out 0.8s both',
                  }}
                >
                  <h1 className="font-dancing text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#3d1e1e] leading-tight tracking-wide">
                    Wedding Invitation
                  </h1>
                  <p className="font-elegant mt-3 text-sm sm:text-base md:text-lg text-[#3d1e1e]/75 font-light italic">
                    Join us for the celebration of our love
                  </p>
                </div>

                {/* Names + Monogram + Details */}
                <div 
                  className="mt-8 flex flex-col items-center gap-5"
                  style={{
                    animation: 'fadeInUp 0.8s ease-out 1s both',
                  }}
                >
                  <div
                    className={[
                      "wedding-hero-monogram",
                      prefersReducedMotion ? "" : "wedding-hero-monogram-pulse",
                    ].join(" ")}
                    aria-label="Couple monogram"
                    title="Couple monogram"
                  >
                    <span className="text-[#D4AF37] font-semibold tracking-wide">
                      {monogram}
                    </span>
                  </div>

                  <h2 className="font-dancing text-center text-2xl sm:text-3xl md:text-4xl font-light text-[#3d1e1e] tracking-wide">
                    {groomName} <span className="font-script text-[#D4AF37] text-3xl sm:text-4xl md:text-5xl">&</span> {brideName}
                  </h2>

                  <div className="text-center space-y-1">
                    <p className="font-elegant text-xs sm:text-sm md:text-base text-[#3d1e1e]/80 font-light">{weddingDateText}</p>
                    <p className="font-elegant text-xs sm:text-sm md:text-base text-[#3d1e1e]/80 font-light">{venueText}</p>
                  </div>
                </div>

                {/* Countdown */}
                <div 
                  className="mt-8"
                  style={{
                    animation: 'fadeInUp 0.8s ease-out 1.2s both',
                  }}
                >
                  <CountdownSection countdown={countdown} />
                </div>
              </div>
            </div>
          </div>


        </div>
      </div>

      {/* Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Lora:wght@400;500;600&family=Tangerine:wght@400;700&family=Cinzel:wght@400;600;700&family=Cormorant+Garamond:wght@300;400;600&display=swap');
        .font-dancing { font-family: 'Playfair Display', serif; }
        .font-elegant { font-family: 'Lora', serif; }
        .font-script { font-family: 'Tangerine', cursive; }

        @keyframes fadeInContent {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      <style>{getCSSStyles(prefersReducedMotion)}</style>
    </section>
  );
}
