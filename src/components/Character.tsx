import { useEffect, useState } from "react";
import { motion, animate } from "motion/react";

interface CharacterProps {
  x: number;
  y: number;
  distance: number;
  isMoving: boolean;
  isJumping: boolean;
  isAttacking: boolean;
  powerUp: 'none' | 'fire' | 'water' | 'wind' | 'earth';
  direction: 'left' | 'right';
  spriteUrl: string;
  jumpSpriteUrl: string;
  attackSpriteUrl: string;
}

export const Character = ({ x, y, distance, isMoving, isJumping, isAttacking, powerUp, direction, spriteUrl, jumpSpriteUrl, attackSpriteUrl }: CharacterProps) => {
  const [dimensions, setDimensions] = useState({ w: 0, h: 0 });
  const [jumpDim, setJumpDim] = useState({ w: 0, h: 0 });
  const [attackFrameDim, setAttackFrameDim] = useState({ w: 0, h: 0 });
  
  const COLUMNS = 4; 
  const ROWS = 4;
  
  const ATTACK_COLUMNS = 4; 
  const ATTACK_ROWS = 4;

  // Si tiene el poder activado, la rejilla del sprite de ataque podría cambiar
  // Asumiremos que poderes.png es un 4x4
  const CURRENT_ATTACK_COLS = powerUp !== 'none' ? 4 : ATTACK_COLUMNS;
  const CURRENT_ATTACK_ROWS = powerUp !== 'none' ? 4 : ATTACK_ROWS;

  // Sincronización por distancia real
  const frame = isMoving ? Math.floor(Math.abs(distance) / 25) % 4 : 0;
  const row = isMoving ? 1 : 0;

  const [version, setVersion] = useState(() => new Date().getTime());
  
  useEffect(() => {
    setVersion(new Date().getTime());
  }, [spriteUrl, jumpSpriteUrl, attackSpriteUrl, powerUp]);

  useEffect(() => {
    const cacheBuster = `?v=${version}`;
    
    // Caminar
    const img = new Image();
    img.src = `${spriteUrl}${cacheBuster}`;
    img.onload = () => {
      setDimensions({
        w: img.naturalWidth / COLUMNS,
        h: img.naturalHeight / ROWS
      });
    };

    // Salto
    const imgJump = new Image();
    imgJump.src = `${jumpSpriteUrl}${cacheBuster}`;
    imgJump.onload = () => {
      setJumpDim({
        w: imgJump.naturalWidth,
        h: imgJump.naturalHeight
      });
    };

    // Ataque - Rejilla según el poder
    const currentAttackImg = powerUp !== 'none' ? "/poderes.png" : attackSpriteUrl;
    const imgAttack = new Image();
    imgAttack.src = `${currentAttackImg}${cacheBuster}`;
    imgAttack.onload = () => {
      setAttackFrameDim({
        w: imgAttack.naturalWidth / CURRENT_ATTACK_COLS,
        h: imgAttack.naturalHeight / CURRENT_ATTACK_ROWS
      });
    };
  }, [spriteUrl, jumpSpriteUrl, attackSpriteUrl, COLUMNS, ROWS, version, powerUp, CURRENT_ATTACK_COLS, CURRENT_ATTACK_ROWS]);

  const [attackFrame, setAttackFrame] = useState(0);
  const [fireDim, setFireDim] = useState({ w: 0, h: 0 });

  useEffect(() => {
    if (isAttacking) {
      setAttackFrame(0);
      const totalFrames = powerUp !== 'none' ? 4 : ATTACK_COLUMNS * ATTACK_ROWS;
      
      // Usamos animate para un recorrido de frames mucho más fluido y con "easing"
      const controls = animate(0, totalFrames - 1, {
        duration: 0.5,
        ease: powerUp !== 'none' ? "backOut" : "circOut", // Easing especial para poderes
        onUpdate: (latest) => {
          setAttackFrame(Math.round(latest));
        }
      });
      
      return () => controls.stop();
    } else {
      setAttackFrame(0);
    }
  }, [isAttacking, powerUp, ATTACK_COLUMNS, ATTACK_ROWS]);

  useEffect(() => {
    if (powerUp !== 'none') {
      const img = new Image();
      img.src = `/poderes.png?v=${version}`;
      img.onload = () => {
        setFireDim({
          w: img.naturalWidth / 4, // Asumimos 4 columnas para el efecto
          h: img.naturalHeight / 4  // Asumimos 4 filas
        });
      };
    }
  }, [powerUp, version]);

  if (dimensions.w === 0) return null;

  let currentSprite = spriteUrl;
  let activeW = dimensions.w;
  let activeH = dimensions.h;
  let activeCols = COLUMNS;
  let activeRows = ROWS;

  // El personaje SIEMPRE usa su sprite base o de ataque, no se convierte en el poder
  if (isAttacking && attackFrameDim.w > 0) {
    currentSprite = attackSpriteUrl;
    activeW = attackFrameDim.w;
    activeH = attackFrameDim.h;
    activeCols = ATTACK_COLUMNS;
    activeRows = ATTACK_ROWS;
  } else if (isJumping) {
    currentSprite = jumpSpriteUrl;
    activeW = dimensions.w;
    activeH = dimensions.h;
    activeCols = COLUMNS;
    activeRows = ROWS;
  }

  const spriteWithCache = `${currentSprite}?v=${version}`;
  
  // Lógica de posición de sprite del personaje
  let posX = 0;
  let posY = 0;

  if (isAttacking) {
    // Para el personaje usamos su lógica normal de ataque
    posX = -( (attackFrame % activeCols) * activeW );
    posY = -( Math.floor(attackFrame / activeCols) * activeH );
  } else if (isJumping) {
    posX = 0;
    posY = 0;
  } else {
    posX = -(frame * activeW);
    posY = -(row * activeH);
  }

  const scale = 0.65; // Tamaño aumentado en un 30% respecto al 0.5 inicial

  return (
    <div
      id="cacique-container"
      className="absolute z-50 pointer-events-none"
      style={{
        left: x,
        top: y,
        transform: 'translate(-50%, -100%)',
      }}
    >
      {/* AURA DE PODER: Fuego o Agua */}
      {powerUp !== 'none' && (
        <>
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.6, 0.3],
              rotate: [0, 90, 180, 270, 360],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{
              width: activeW * scale * 3,
              height: activeH * scale * 3,
              background: powerUp === 'fire' 
                ? 'conic-gradient(from 0deg, transparent, rgba(255,100,0,0.4), transparent, rgba(255,50,0,0.4), transparent)'
                : powerUp === 'water'
                ? 'conic-gradient(from 0deg, transparent, rgba(0,150,255,0.4), transparent, rgba(0,100,255,0.4), transparent)'
                : powerUp === 'wind'
                ? 'conic-gradient(from 0deg, transparent, rgba(255,255,255,0.4), transparent, rgba(200,255,200,0.4), transparent)'
                : 'conic-gradient(from 0deg, transparent, rgba(139,69,19,0.4), transparent, rgba(101,67,33,0.4), transparent)',
              filter: 'blur(20px)',
              zIndex: -1
            }}
          />
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
            style={{
              width: activeW * scale * 2,
              height: activeH * scale * 2,
              background: powerUp === 'fire'
                ? 'radial-gradient(circle, rgba(255,150,0,0.7) 0%, rgba(255,50,0,0.3) 60%, transparent 80%)'
                : powerUp === 'water'
                ? 'radial-gradient(circle, rgba(0,200,255,0.7) 0%, rgba(0,100,255,0.3) 60%, transparent 80%)'
                : powerUp === 'wind'
                ? 'radial-gradient(circle, rgba(255,255,255,0.7) 0%, rgba(200,255,200,0.3) 60%, transparent 80%)'
                : 'radial-gradient(circle, rgba(139,69,19,0.7) 0%, rgba(101,67,33,0.3) 60%, transparent 80%)',
              filter: 'blur(10px)',
              zIndex: -1
            }}
          />
        </>
      )}

      <div
        id="cacique-sprite"
        style={{
          width: `${activeW}px`,
          height: `${activeH}px`,
          backgroundImage: `url(${spriteWithCache})`,
          backgroundSize: `${activeW * activeCols}px ${activeH * activeRows}px`,
          backgroundPosition: `${posX}px ${posY}px`,
          backgroundRepeat: 'no-repeat',
          imageRendering: 'pixelated',
          transform: `scaleX(${direction === 'left' ? -1 : 1}) scale(${scale})`,
          transformOrigin: 'bottom center',
          boxShadow: isAttacking && powerUp !== 'none' 
            ? (powerUp === 'fire' ? '0 0 30px rgba(255,100,0,0.8)' : powerUp === 'water' ? '0 0 30px rgba(0,100,255,0.8)' : powerUp === 'wind' ? '0 0 30px rgba(255,255,255,0.8)' : '0 0 30px rgba(139,69,19,0.8)')
            : 'none',
          filter: powerUp !== 'none' 
            ? `brightness(${isAttacking ? 1.4 : 1.1}) saturate(1.2) drop-shadow(0 0 10px ${powerUp === 'fire' ? 'rgba(255,150,0,0.5)' : powerUp === 'water' ? 'rgba(0,150,255,0.5)' : powerUp === 'wind' ? 'rgba(255,255,255,0.5)' : 'rgba(139,69,19,0.5)'})` 
            : 'none',
          transition: 'box-shadow 0.2s ease-out, filter 0.2s ease-out'
        }}
      >
        {/* Sombra anclada a los pies - se queda abajo mientras saltas */}
        <div 
          className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-black/20 blur-md rounded-full -z-10" 
          style={{ 
            width: dimensions.w * 0.4, 
            height: 10,
            opacity: isJumping ? 0.3 : 0.6,
            transform: `translateX(-50%) scale(${isJumping ? 0.8 : 1})`,
            transition: 'all 0.2s ease-out'
          }}
        />
      </div>
    </div>
  );
};
