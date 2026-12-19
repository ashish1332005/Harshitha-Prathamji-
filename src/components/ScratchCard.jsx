import React, { useEffect, useRef, useState } from 'react';

export default function ScratchCard({ revealValue, label, id }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const lastPointRef = useRef({ x: 0, y: 0 });
  const scratchCountRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const width = container.clientWidth || 120;
    const height = container.clientHeight || 150;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#f9ecd5');
    grad.addColorStop(0.2, '#e2c293');
    grad.addColorStop(0.5, '#fcf1dc');
    grad.addColorStop(0.8, '#d0a770');
    grad.addColorStop(1, '#b58b53');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 3;
    for (let x = -height; x < width; x += 12) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height, height);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    for (let i = 0; i < 15; i++) {
      const px = Math.random() * width;
      const py = Math.random() * height;
      ctx.beginPath();
      ctx.arc(px, py, Math.random() * 2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = 'rgba(184, 148, 102, 0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(4, 4, width - 8, height - 8);
  }, []);

  const getCoords = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    if (e.touches && e.touches[0]) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const scratchDot = (x, y) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    scratchCountRef.current += 1;
    if (scratchCountRef.current >= 4) {
      setRevealed(true);
    }
  };

  const scratchLine = (x, y) => {
    if (!isDrawing || revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.lineWidth = 44;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    lastPointRef.current = { x, y };
    scratchCountRef.current += 1;
    if (scratchCountRef.current >= 4) {
      setRevealed(true);
    }
  };

  const startScratch = (x, y) => {
    setIsDrawing(true);
    lastPointRef.current = { x, y };
    scratchDot(x, y);
  };

  return (
    <div className="flex flex-col items-center">
      <div
        id={id}
        ref={containerRef}
        className="scratch-container w-28 h-36 bg-[#fdf4eb] border border-wedding-gold-dark/20 rounded-xl flex flex-col items-center justify-center shadow-[inset_0_2px_4px_rgba(0,0,0,0.06),_0_4px_12px_rgba(0,0,0,0.04)] overflow-hidden relative cursor-pointer select-none transition-all duration-300"
      >
        <div className="flex flex-col items-center justify-center p-2 text-center w-full h-full select-none">
          <span className="font-serif font-bold text-wedding-gold-dark text-xl tracking-wide select-all selection:bg-transparent">
            {revealValue}
          </span>
        </div>
        <canvas
          ref={canvasRef}
          className={`scratch-canvas transition-opacity duration-700 ${
            revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          onMouseDown={(e) => {
            const p = getCoords(e);
            startScratch(p.x, p.y);
          }}
          onMouseMove={(e) => {
            if (!isDrawing || revealed) return;
            e.preventDefault();
            const p = getCoords(e);
            scratchLine(p.x, p.y);
          }}
          onMouseUp={() => setIsDrawing(false)}
          onMouseLeave={() => setIsDrawing(false)}
          onTouchStart={(e) => {
            const p = getCoords(e);
            startScratch(p.x, p.y);
          }}
          onTouchMove={(e) => {
            if (!isDrawing || revealed) return;
            if (e.cancelable) e.preventDefault();
            const p = getCoords(e);
            scratchLine(p.x, p.y);
          }}
          onTouchEnd={() => setIsDrawing(false)}
        />
      </div>
      <span className="mt-3 text-wedding-text-light font-sans text-xs tracking-[0.2em] font-medium uppercase">
        {label}
      </span>
    </div>
  );
}
