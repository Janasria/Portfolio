import React, { useEffect, useState } from "react";

export default function GlassCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[50]">
      <div
        className="
          fixed 
          w-10 h-10           /* small soft spotlight */
          rounded-full 
          bg-white/5          /* transparent center */
          backdrop-blur-xl

          shadow-[0_0_50px_20px_rgba(200,170,255,0.15)]   /* outer neon glow */
          dark:shadow-[0_0_60px_25px_rgba(200,170,255,0.1)]

          transition-transform duration-150 ease-out
        "
        style={{
          transform: `translate(${pos.x - 20}px, ${pos.y - 20}px)`,
        }}
      />
    </div>
  );
}
