import { useEffect, useState } from "react";

interface EarthBlastProps {
  x: number;
  y: number;
  direction: 'left' | 'right';
  scrollX: number;
  version: number;
}

export const EarthBlast = ({ x, y, direction, scrollX, version }: EarthBlastProps) => {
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
        backgroundPosition: `${-(frame * 64)}px -192px`, // Fila 3 para Tierra
        imageRendering: 'pixelated',
        transform: `translate(-50%, -50%) scaleX(${direction === 'left' ? -1 : 1}) scale(1.5)`,
        filter: 'drop-shadow(0 0 15px rgba(139,69,19,0.8)) brightness(1.1)'
      }}
    />
  );
};
