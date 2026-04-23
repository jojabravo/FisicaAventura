import { useEffect, useState } from "react";

interface WindBlastProps {
  x: number;
  y: number;
  direction: 'left' | 'right';
  scrollX: number;
  version: number;
}

export const WindBlast = ({ x, y, direction, scrollX, version }: WindBlastProps) => {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % 4);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // La posición visual depende del x absoluto menos el scroll
  const visualX = window.innerWidth / 2 + (x - scrollX);

  return (
    <div 
      className="absolute z-40 pointer-events-none"
      style={{
        left: visualX,
        top: y - 60, // Ajustado a la altura del bastón
        width: '64px',
        height: '64px',
        backgroundImage: 'url("/poderes.png")',
        backgroundSize: '256px 256px',
        backgroundPosition: `${-(frame * 64)}px -128px`, // Fila 2 para Viento
        imageRendering: 'pixelated',
        transform: `translate(-50%, -50%) scaleX(${direction === 'left' ? -1 : 1}) scale(1.5)`,
        filter: 'drop-shadow(0 0 15px rgba(255,255,255,0.7)) brightness(1.2)'
      }}
    />
  );
};
