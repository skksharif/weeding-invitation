// src/components/styles/weddingHeroStyles.js

export function getCSSStyles(prefersReducedMotion) {
  const enableAnim = !prefersReducedMotion;

  return `
  /* Background Jali */
  .wedding-hero-jali{
    background:
      radial-gradient(circle at 12px 12px, rgba(255,247,230,0.14) 2px, transparent 3px) 0 0/24px 24px,
      radial-gradient(circle at 12px 12px, rgba(212,175,55,0.07) 1px, transparent 2px) 12px 12px/24px 24px;
    mix-blend-mode: soft-light;
    opacity: 0.55;
  }

  /* Frame border */
  .wedding-hero-frame{
    background: linear-gradient(135deg, rgba(212,175,55,0.85), rgba(107,27,42,0.35), rgba(212,175,55,0.65));
  }

  /* Rangoli corners */
  .wedding-hero-rangoli{
    background:
      radial-gradient(220px 140px at 0% 0%, rgba(212,175,55,0.18), transparent 70%),
      radial-gradient(220px 140px at 100% 0%, rgba(212,175,55,0.14), transparent 70%),
      radial-gradient(220px 140px at 0% 100%, rgba(107,27,42,0.14), transparent 70%),
      radial-gradient(220px 140px at 100% 100%, rgba(107,27,42,0.12), transparent 70%);
  }

  /* Bokeh */
  .wedding-hero-bokeh{
    background: radial-gradient(circle at 30% 30%, rgba(255,247,230,0.55), rgba(212,175,55,0.18), rgba(107,27,42,0.08), transparent 70%);
    ${enableAnim ? "animation-name: weddingBokehDrift; animation-timing-function: ease-in-out; animation-iteration-count: infinite;" : ""}
  }
  @keyframes weddingBokehDrift {
    0% { transform: translate3d(0,0,0) scale(1); }
    50% { transform: translate3d(18px,-14px,0) scale(1.05); }
    100% { transform: translate3d(0,0,0) scale(1); }
  }

  /* Monogram */
  .wedding-hero-monogram{
    width: 92px;
    height: 92px;
    border-radius: 999px;
    display: grid;
    place-items: center;
    background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.85), rgba(255,247,230,0.8));
    border: 1px solid rgba(107,27,42,0.16);
    box-shadow: 0 14px 35px rgba(61,30,30,0.12);
    position: relative;
  }
  .wedding-hero-monogram::after{
    content:"";
    position:absolute;
    inset:-8px;
    border-radius:999px;
    background: radial-gradient(circle, rgba(212,175,55,0.22), transparent 60%);
    opacity: 0.85;
    ${enableAnim ? "animation: weddingGlow 2.8s ease-in-out infinite;" : ""}
  }
  .wedding-hero-monogram > span{ position: relative; z-index: 1; }
  @keyframes weddingGlow{
    0%,100%{ transform: scale(1); opacity: 0.75; }
    50%{ transform: scale(1.06); opacity: 1; }
  }

  /* Diyas */
  .wedding-hero-diya{
    width: 66px;
    height: 66px;
    border-radius: 999px;
    background: radial-gradient(circle at 40% 40%, rgba(244,180,0,0.55), rgba(212,175,55,0.18), transparent 70%);
    ${enableAnim ? "animation: weddingFlicker 1.9s ease-in-out infinite;" : ""}
  }
  @keyframes weddingFlicker{
    0%,100%{ transform: scale(1); opacity: 0.75; }
    35%{ transform: scale(1.06); opacity: 0.95; }
    70%{ transform: scale(0.98); opacity: 0.78; }
  }

  /* Petals */
  .wedding-hero-petal{
    border-radius: 999px;
    background: radial-gradient(circle at 35% 30%, rgba(255,247,230,0.92), rgba(244,180,0,0.25), rgba(107,27,42,0.18));
    box-shadow: 0 10px 30px rgba(61,30,30,0.12);
    ${enableAnim ? "animation-name: weddingPetalFall; animation-timing-function: linear; animation-iteration-count: infinite;" : ""}
  }
  @keyframes weddingPetalFall{
    0%{ transform: translate3d(0,-60px,0) rotate(0deg); opacity: 0; }
    10%{ opacity: 0.8; }
    100%{ transform: translate3d(var(--petal-drift, -10vw), 105vh, 0) rotate(var(--petal-rot, 120deg)); opacity: 0.0; }
  }

  /* ENVELOPE INTRO */
  .wedding-env{
    position: relative;
    height: 340px;
    border-radius: 20px;
    perspective: 900px;
    transform: translateY(0);
  }
  .wedding-env__shadow{
    position:absolute;
    left: 50%;
    bottom: -16px;
    width: 86%;
    height: 34px;
    transform: translateX(-50%);
    background: radial-gradient(closest-side, rgba(0,0,0,0.35), transparent 70%);
    filter: blur(8px);
    opacity: 0.45;
  }
  .wedding-env__back{
    position:absolute;
    inset: 0;
    border-radius: 20px;
    background:
      linear-gradient(135deg, rgba(255,247,230,0.96), rgba(255,247,230,0.88)),
      radial-gradient(260px 140px at 10% 20%, rgba(212,175,55,0.10), transparent 60%),
      repeating-linear-gradient(135deg, rgba(255,255,255,0.02) 0 6px, rgba(0,0,0,0.02) 6px 12px);
    border: 1px solid rgba(212,175,55,0.18);
    box-shadow: 0 14px 38px rgba(0,0,0,0.25);
  }

  /* Paper that slides out */
  .wedding-env__paper{
    position:absolute;
    left: 6%;
    right: 6%;
    bottom: 14%;
    height: 74%;
    border-radius: 16px;
    background:
      linear-gradient(180deg, rgba(255,255,255,0.98), rgba(255,247,230,0.94)),
      repeating-linear-gradient(135deg, rgba(255,255,255,0.015) 0 8px, rgba(0,0,0,0.015) 8px 16px);
    border: 1px solid rgba(107,27,42,0.10);
    transform: translateY(22%);
    opacity: 0;
    overflow: hidden;
    ${enableAnim ? "transition: transform 1600ms cubic-bezier(.2,.8,.2,1), opacity 900ms ease;" : ""}
  }
  .wedding-env__paperInner{
    height: 100%;
    padding: 18px 18px 14px;
    display:flex;
    flex-direction: column;
    justify-content: center;
  }
  .wedding-env__seal{
    width: 54px;
    height: 54px;
    border-radius: 999px;
    margin: 0 auto 10px;
    background: radial-gradient(circle at 35% 30%, rgba(212,175,55,0.95), rgba(107,27,42,0.35));
    box-shadow: 0 12px 30px rgba(61,30,30,0.18);
  }

  /* Front folds */
  .wedding-env__front{
    position:absolute;
    inset: 0;
    border-radius: 22px;
    overflow: hidden;
    pointer-events:none;
  }
  .wedding-env__front::before{
    content:"";
    position:absolute;
    inset: 0;
    background:
      linear-gradient(135deg, rgba(107,27,42,0.06), rgba(212,175,55,0.05)),
      linear-gradient(180deg, rgba(255,247,230,0.0), rgba(255,247,230,0.25));
    clip-path: polygon(0 0, 100% 0, 50% 58%);
    opacity: 0.6;
  }
  .wedding-env__front::after{
    content:"";
    position:absolute;
    inset: 0;
    background: rgba(107,27,42,0.06);
    clip-path: polygon(0 100%, 100% 100%, 50% 58%);
    opacity: 0.18;
  }

  /* Flap */
  .wedding-env__flap{
    position:absolute;
    inset: 0;
    border-radius: 20px;
    transform-origin: top center;
    transform: rotateX(0deg);
    background:
      linear-gradient(135deg, rgba(212,175,55,0.09), rgba(107,27,42,0.08)),
      linear-gradient(180deg, rgba(255,247,230,0.92), rgba(255,247,230,0.78));
    clip-path: polygon(0 0, 100% 0, 50% 58%);
    border-top: 1px solid rgba(212,175,55,0.22);
    ${enableAnim ? "transition: transform 1600ms cubic-bezier(.19,.8,.22,1);" : ""}
  }

  /* OPEN STATE */
  .wedding-env.is-open .wedding-env__flap{
    transform: rotateX(-150deg);
  }
  .wedding-env.is-open .wedding-env__paper{
    transform: translateY(-8%);
    opacity: 1;
  }
  .wedding-env.is-done{
    opacity: 0;
    transform: translateY(10px) scale(0.98);
    ${enableAnim ? "transition: opacity 800ms ease, transform 800ms ease;" : ""}
  }

  /* Reduced motion */
  ${prefersReducedMotion ? `
    .wedding-hero-bokeh,
    .wedding-hero-monogram::after,
    .wedding-hero-diya,
    .wedding-hero-petal{
      animation: none !important;
    }
  ` : ""}
  `;
}
