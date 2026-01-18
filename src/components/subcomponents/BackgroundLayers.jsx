// src/components/subcomponents/BackgroundLayers.jsx

export function BackgroundLayers({ bokeh, prefersReducedMotion }) {
  return (
    <>
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(1100px 600px at 20% 15%, rgba(212,175,55,0.18), transparent 55%),' +
            'radial-gradient(900px 500px at 85% 30%, rgba(255,247,230,0.10), transparent 60%),' +
            'linear-gradient(135deg, #3d0c18 0%, #6B1B2A 40%, #2a0712 100%)',
        }}
      />

      {/* Jali / pattern overlay */}
      <div className="absolute inset-0 wedding-hero-jali pointer-events-none" />

      {/* Bokeh layer */}
      <div className="absolute inset-0 pointer-events-none">
        {bokeh.map((b) => (
          <span
            key={b.i}
            className="absolute rounded-full wedding-hero-bokeh"
            style={{
              top: `${b.top}%`,
              left: `${b.left}%`,
              width: `${b.size}px`,
              height: `${b.size}px`,
              filter: `blur(${b.blur}px)`,
              opacity: b.opacity,
              animationDelay: `${b.delay}s`,
              animationDuration: `${b.duration}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}
