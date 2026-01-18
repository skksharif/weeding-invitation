// src/components/subcomponents/DiyasLayer.jsx

export function DiyasLayer({ prefersReducedMotion }) {
  if (prefersReducedMotion) return null;

  return (
    <>
      <div className="absolute bottom-10 left-8 hidden sm:block pointer-events-none">
        <div className="wedding-hero-diya" />
      </div>
      <div className="absolute bottom-10 right-8 hidden sm:block pointer-events-none">
        <div className="wedding-hero-diya" />
      </div>
    </>
  );
}
