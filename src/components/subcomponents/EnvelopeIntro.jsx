// src/components/subcomponents/EnvelopeIntro.jsx
import { useState } from "react";

export function EnvelopeIntro({ showIntro, introPhase, groomName, brideName }) {
  const [skipped, setSkipped] = useState(false);
  if (!showIntro || skipped) return null;

  return (
    <div
      className={[
        "fixed inset-0 z-[60] flex items-center justify-center",
        introPhase === "done" ? "pointer-events-none" : "pointer-events-auto",
      ].join(" ")}
      aria-hidden="true"
    >
      {/* Backdrop with vignette */}
      <div
        className="intro-backdrop absolute inset-0"
        style={{
          opacity: introPhase === "done" ? 0 : 1,
          transition: "opacity 800ms ease-out",
          backgroundImage: `url(/bg2.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />
      {/* Background Overlay */}
      <div 
        className="absolute inset-0 bg-black/20"
        style={{
          opacity: introPhase === "done" ? 0 : 1,
          transition: "opacity 800ms ease-out",
        }}
      />
      {/* Envelope container */}
      <div 
        className="relative w-[min(520px,92vw)]"
        style={{
          opacity: introPhase === "done" ? 0 : 1,
          transform: introPhase === "done" ? "translateY(10px) scale(0.98)" : "translateY(0) scale(1)",
          transition: "opacity 700ms ease-out, transform 700ms ease-out",
        }}
      >
        <div
          className={[
            "intro-env",
            introPhase === "open" ? "is-open" : "",
          ].join(" ")}
        >
          <div className="intro-env__shadow" />

          {/* Base */}
          <div className="intro-env__base">
            {/* Texture overlay */}
            <div className="intro-env__texture" />
          </div>

          {/* Paper card */}
          <div className="intro-env__paper">
            <div className="intro-env__paperInner">
              <div className="intro-env__seal" aria-hidden="true" />
              <p className="intro-font-sub text-center text-[10px] sm:text-xs md:text-sm tracking-wide text-[#3d1e1e]/70">
                With the blessings of our families
              </p>
              <h2 className="intro-font-title mt-1 text-center text-2xl sm:text-3xl md:text-4xl font-semibold text-[#3d1e1e]">
                Wedding Invitation
              </h2>
              <p className="intro-font-sub mt-1 text-center text-xs sm:text-sm md:text-base text-[#3d1e1e]/70">
                {groomName} &amp; {brideName}
              </p>
            </div>
          </div>

          {/* Front folds */}
          <div className="intro-env__front">
            <div className="intro-env__frontLeft" />
            <div className="intro-env__frontRight" />
            <div className="intro-env__frontBottom" />
          </div>

          {/* Top flap */}
          <div className="intro-env__flap" />
        </div>

        {/* Helper text + Skip */}
        <div 
          className="mt-4 flex items-center justify-center gap-3"
          style={{
            opacity: introPhase === "done" ? 0 : 1,
            transition: "opacity 600ms ease-out",
          }}
        >
          <p className="text-center text-[10px] sm:text-xs md:text-sm text-[#FFF7E6]/75">
            Opening your invitation…
          </p>
          <button
            type="button"
            onClick={() => setSkipped(true)}
            className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] sm:text-xs md:text-sm font-semibold text-[#FFF7E6] hover:bg-white/15 focus:outline-none focus:ring-4 focus:ring-white/20 transition-colors"
            aria-label="Skip intro animation"
          >
            Skip
          </button>
        </div>
      </div>

      {/* Scoped styles for the intro envelope */}
      <style>{`
        .intro-font-title{ font-family: 'Cinzel', serif; letter-spacing: 0.02em; font-weight: 600; }
        .intro-font-sub{ font-family: 'Cormorant Garamond', serif; letter-spacing: 0.01em; font-weight: 400; }

        .intro-backdrop{
          background:
            radial-gradient(800px 400px at 50% 20%, rgba(255,247,230,0.06), transparent 60%),
            linear-gradient(180deg, #1a0a0f 0%, #3b0f1a 50%, #1a0a0f 100%);
        }

        .intro-env{ position: relative; height: 320px; perspective: 900px; }
        .intro-env__shadow{ position:absolute; left:50%; bottom:-14px; width:88%; height:30px; transform:translateX(-50%); background:radial-gradient(closest-side, rgba(0,0,0,0.35), transparent 70%); filter:blur(8px); opacity:0.45; }

        /* Base with premium double border */
        .intro-env__base{
          position:absolute; inset:0; border-radius: 8px;
          background: linear-gradient(135deg, rgba(255,247,230,0.96), rgba(255,247,230,0.9));
          box-shadow:
            inset 0 0 0 1px rgba(107,27,42,0.16),
            0 14px 34px rgba(0,0,0,0.22);
          border: 1px solid rgba(212,175,55,0.55);
        }

        /* Subtle paper texture */
        .intro-env__texture{ position:absolute; inset:0; border-radius:8px; opacity:0.12; pointer-events:none;
          background: repeating-linear-gradient(135deg, rgba(255,255,255,0.08) 0 6px, rgba(0,0,0,0.06) 6px 12px);
          mix-blend-mode: soft-light;
        }

        /* Paper card */
        .intro-env__paper{
          position:absolute; left:6%; right:6%; bottom:14%; height:74%; border-radius:6px;
          background: linear-gradient(180deg, rgba(255,255,255,0.98), rgba(255,247,230,0.94));
          border: 1px solid rgba(107,27,42,0.10);
          transform: translateY(24%);
          opacity: 0; overflow:hidden;
          transition: transform 1600ms cubic-bezier(.2,.8,.2,1), opacity 900ms ease;
          z-index: 5; /* below flap until open */
        }
        .intro-env__paperInner{ height:100%; padding:16px 14px; display:flex; flex-direction:column; justify-content:center; }
        .intro-env__seal{ width:36px; height:36px; border-radius:999px; margin:0 auto 10px; background: radial-gradient(circle at 35% 30%, rgba(212,175,55,0.85), rgba(107,27,42,0.35)); box-shadow: 0 10px 22px rgba(61,30,30,0.16); }

        /* Front folds */
        .intro-env__front{ position:absolute; inset:0; pointer-events:none; border-radius:8px; overflow:hidden; }
        .intro-env__frontLeft{ position:absolute; inset:0; clip-path: polygon(0 0, 50% 58%, 0 100%); background: linear-gradient(135deg, rgba(107,27,42,0.05), rgba(212,175,55,0.05)); }
        .intro-env__frontRight{ position:absolute; inset:0; clip-path: polygon(100% 0, 50% 58%, 100% 100%); background: linear-gradient(225deg, rgba(107,27,42,0.05), rgba(212,175,55,0.05)); }
        .intro-env__frontBottom{ position:absolute; inset:0; clip-path: polygon(0 100%, 100% 100%, 50% 58%); background: linear-gradient(180deg, rgba(107,27,42,0.06), rgba(212,175,55,0.06)); opacity:0.75; }

        /* Top flap */
        .intro-env__flap{
          position:absolute; inset:0; border-radius:8px; transform-origin: top center; transform: rotateX(0deg);
          background: linear-gradient(180deg, rgba(255,247,230,0.92), rgba(255,247,230,0.78));
          border-top: 1px solid rgba(212,175,55,0.22);
          clip-path: polygon(0 0, 100% 0, 50% 58%);
          z-index: 10;
          transition: transform 1600ms cubic-bezier(.19,.8,.22,1);
        }

        /* Open state */
        .intro-env.is-open .intro-env__flap{ transform: rotateX(-150deg); }
        .intro-env.is-open .intro-env__paper{ transform: translateY(-6%); opacity:1; }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce){
          .intro-env__flap, .intro-env__paper{ transition: none !important; transform: none !important; opacity: 1; }
        }
      `}</style>
    </div>
  );
}
