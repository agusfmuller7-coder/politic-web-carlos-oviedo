import { useState, useRef, useCallback, useEffect } from "react";

export default function BeforeAfterSlider({ imgAntes, imgDespues, alt = "Comparación antes y después" }) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);
  const isDragging = useRef(false);
  const moved = useRef(false);

  const updatePosition = useCallback((clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  const handlePointerDown = (e) => {
    e.stopPropagation();
    isDragging.current = true;
    moved.current = false;
    containerRef.current?.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current) return;
    e.stopPropagation();
    moved.current = true;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e) => {
    e.stopPropagation();
    isDragging.current = false;
  };

  const handleClick = (e) => {
    if (moved.current) {
      e.stopPropagation();
      moved.current = false;
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") setPosition((p) => Math.max(0, p - 2));
    else if (e.key === "ArrowRight") setPosition((p) => Math.min(100, p + 2));
  };

  if (!imgAntes || !imgDespues) {
    const fallback = imgDespues || imgAntes;
    if (!fallback) return null;
    return (
      <div className="w-full h-48 rounded-xl overflow-hidden">
        <img src={fallback} alt={alt} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      role="slider"
      aria-label="Comparar antes y después de la obra"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className="relative w-full h-48 rounded-xl overflow-hidden cursor-col-resize select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      style={{ touchAction: "none" }}
    >
      <img
        src={imgDespues}
        alt={`${alt} — después`}
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <img
          src={imgAntes}
          alt={`${alt} — antes`}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ minWidth: containerRef.current ? `${containerRef.current.offsetWidth}px` : "100%" }}
          draggable={false}
        />
      </div>

      {/* Divisor */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_6px_rgba(0,0,0,0.5)]"
        style={{ left: `${position}%`, transform: "translateX(-50%)" }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-lg flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-ink">
            <path d="M5 3L2 8L5 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M11 3L14 8L11 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Etiquetas */}
      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-ink/60 text-white text-[10px] font-semibold uppercase tracking-wider">
        Antes
      </span>
      <span className="absolute top-2 right-2 px-2 py-0.5 rounded bg-ink/60 text-white text-[10px] font-semibold uppercase tracking-wider">
        Después
      </span>
    </div>
  );
}
