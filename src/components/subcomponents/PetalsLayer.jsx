// src/components/subcomponents/PetalsLayer.jsx

export function PetalsLayer({ petals }) {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {petals.map((p) => (
        <span
          key={p.i}
          className="absolute -top-10 wedding-hero-petal"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 0.65}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            '--petal-drift': `${p.drift}vw`,
            '--petal-rot': `${p.rot}deg`,
          }}
        />
      ))}
    </div>
  );
}
