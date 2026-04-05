import { useMemo } from "react";

const Fireflies = () => {
  const particles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 4 + 2,
        delay: `${Math.random() * 6}s`,
        duration: `${Math.random() * 4 + 3}s`,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full animate-firefly"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: `radial-gradient(circle, hsl(55 80% 55% / 0.8), hsl(145 60% 45% / 0.2))`,
            animationDelay: p.delay,
            animationDuration: p.duration,
            filter: "blur(1px)",
          }}
        />
      ))}
    </div>
  );
};

export default Fireflies;
