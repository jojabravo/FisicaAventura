import { useEffect, useState, useCallback, useRef } from "react";
import { Character } from "./Character";
import { FireBlast } from "./FireBlast";
import { WaterBlast } from "./WaterBlast";
import { WindBlast } from "./WindBlast";
import { EarthBlast } from "./EarthBlast";
import { BackgroundMusic } from "./BackgroundMusic";

const SPRITE_URL = "/spritesheet.png";
const JUMP_SPRITE_URL = "/spritesalto.png";
const BG_URL = "/background.png";
const FG_URL = "/foreground.png"; // Nueva capa de primer plano

interface Projectile {
  id: number;
  x: number;
  y: number; // Nueva propiedad para disparo en salto
  direction: 'left' | 'right';
  distanceMoved: number;
  type: 'fire' | 'water' | 'wind' | 'earth';
}

export const World = () => {
  const [x, setX] = useState(window.innerWidth / 2);
  const [scrollX, setScrollX] = useState(0);
  const scrollXRef = useRef(0);
  const directionRef = useRef<'left' | 'right'>('right');
  const showPowerUpRef = useRef(true);
  const showWaterPowerUpRef = useRef(true);
  const showWindPowerUpRef = useRef(true);
  const showEarthPowerUpRef = useRef(true);
  const powerUpRef = useRef<'none' | 'fire' | 'water' | 'wind' | 'earth'>('none');
  
  const [isMoving, setIsMoving] = useState(false);
  const [isJumping, setIsJumping] = useState(false);
  const [isAttacking, setIsAttacking] = useState(false);
  const isAttackingRef = useRef(false);
  const [powerUp, setPowerUp] = useState<'none' | 'fire' | 'water' | 'wind' | 'earth'>('none');
  const [projectiles, setProjectiles] = useState<Projectile[]>([]);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const [showPowerUp, setShowPowerUp] = useState(true);
  const [showWaterPowerUp, setShowWaterWaterPowerUp] = useState(true);
  const [showWindPowerUp, setShowWindPowerUp] = useState(true);
  const [showEarthPowerUp, setShowEarthPowerUp] = useState(true);

  const [yOffset, setYOffset] = useState(0); 

  const pressedKeys = useRef<Set<string>>(new Set());
  const requestRef = useRef<number>(null);
  const attackTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [version] = useState(() => new Date().getTime());
  
  const POWER_UP_POS = 800; 
  const WATER_POWER_UP_POS = 1600; 
  const WIND_POWER_UP_POS = 2400; 
  const EARTH_POWER_UP_POS = 3200; 

  const jumpState = useRef({
    jumping: false,
    velocity: 0,
    offset: 0
  });

  const GROUND_Y = window.innerHeight * 0.96 - 35; 
  const SPEED = 4.5;
  const JUMP_FORCE = -16;
  const GRAVITY = 0.8;

  const handleAttack = useCallback(() => {
    if (isAttackingRef.current) return;
    
    isAttackingRef.current = true;
    setIsAttacking(true);
    
    if (powerUpRef.current !== 'none') {
      const offset = directionRef.current === 'right' ? 20 : -20;
      const newProjectile: Projectile = {
        id: Date.now(),
        x: scrollXRef.current + offset,
        y: GROUND_Y + jumpState.current.offset - 50, // Lanzar desde el bastón a cualquier altura
        direction: directionRef.current,
        distanceMoved: 0,
        type: powerUpRef.current // Guardamos si es fuego o agua
      };
      setProjectiles(prev => [...prev, newProjectile]);
    }

    if (attackTimeoutRef.current) clearTimeout(attackTimeoutRef.current);
    
    attackTimeoutRef.current = setTimeout(() => {
      isAttackingRef.current = false;
      setIsAttacking(false);
    }, 500);
  }, []);

  const move = useCallback(() => {
    let dx = 0;
    const isLeftPressed = pressedKeys.current.has('arrowleft') || pressedKeys.current.has('a');
    const isRightPressed = pressedKeys.current.has('arrowright') || pressedKeys.current.has('d');
    const isJumpPressed = pressedKeys.current.has('arrowup') || pressedKeys.current.has('w') || pressedKeys.current.has(' ');
    const isAttackPressed = pressedKeys.current.has('k') || pressedKeys.current.has('enter') || pressedKeys.current.has('attack_button');

    if (isAttackPressed) {
      handleAttack();
    }

    setProjectiles(prev => 
      prev.map(p => ({
        ...p,
        distanceMoved: p.distanceMoved + 8,
      })).filter(p => p.distanceMoved < 400)
    );

    if (isJumpPressed && !jumpState.current.jumping) {
      jumpState.current.jumping = true;
      jumpState.current.velocity = JUMP_FORCE;
      setIsJumping(true);
    }

    if (jumpState.current.jumping) {
      jumpState.current.offset += jumpState.current.velocity;
      jumpState.current.velocity += GRAVITY;

      if (jumpState.current.offset >= 0) {
        jumpState.current.offset = 0;
        jumpState.current.jumping = false;
        jumpState.current.velocity = 0;
        setIsJumping(false);
      }
      setYOffset(jumpState.current.offset);
    }

    if (isLeftPressed) {
      dx -= SPEED;
      directionRef.current = 'left';
      setDirection('left');
    }
    if (isRightPressed) {
      dx += SPEED;
      directionRef.current = 'right';
      setDirection('right');
    }

    const currentlyMoving = dx !== 0;
    setIsMoving(currentlyMoving);

    if (currentlyMoving) {
      scrollXRef.current += dx;
      setScrollX(scrollXRef.current);

      if (showPowerUpRef.current && Math.abs(scrollXRef.current - POWER_UP_POS) < 60) {
        showPowerUpRef.current = false;
        setShowPowerUp(false);
        powerUpRef.current = 'fire';
        setPowerUp('fire');
      }

      if (showWaterPowerUpRef.current && Math.abs(scrollXRef.current - WATER_POWER_UP_POS) < 60) {
        showWaterPowerUpRef.current = false;
        setShowWaterWaterPowerUp(false);
        powerUpRef.current = 'water';
        setPowerUp('water');
      }

      if (showWindPowerUpRef.current && Math.abs(scrollXRef.current - WIND_POWER_UP_POS) < 60) {
        showWindPowerUpRef.current = false;
        setShowWindPowerUp(false);
        powerUpRef.current = 'wind';
        setPowerUp('wind');
      }

      if (showEarthPowerUpRef.current && Math.abs(scrollXRef.current - EARTH_POWER_UP_POS) < 60) {
        showEarthPowerUpRef.current = false;
        setShowEarthPowerUp(false);
        powerUpRef.current = 'earth';
        setPowerUp('earth');
      }
    }

    requestRef.current = requestAnimationFrame(move);
  }, [SPEED, JUMP_FORCE, GRAVITY, handleAttack]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => pressedKeys.current.add(e.key.toLowerCase());
    const handleKeyUp = (e: KeyboardEvent) => pressedKeys.current.delete(e.key.toLowerCase());

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    requestRef.current = requestAnimationFrame(move);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [move]);

  return (
    <div 
      id="side-scroller-world"
      className="relative w-full h-screen overflow-hidden bg-[#87CEEB] select-none touch-none"
      onContextMenu={(e) => e.preventDefault()}
      style={{ WebkitTouchCallout: 'none' } as any}
    >
      {/* Background Infinito */}
      <div 
        id="pixel-background"
        className="absolute inset-0 w-[200%] h-full"
        style={{
          backgroundImage: `url(${BG_URL})`,
          backgroundSize: 'auto 100%',
          backgroundRepeat: 'repeat-x',
          // Desplazamos el fondo en sentido contrario al movimiento
          backgroundPosition: `${-scrollX}px center`,
          imageRendering: 'pixelated',
        }}
      />

      {/* Atmospheric Overlays */}
      <div className="absolute inset-0 bg-blue-500/5 pointer-events-none z-10" />

      {/* Música de Fondo */}
      <BackgroundMusic />

      {/* Proyectiles de Fuego, Agua y Viento */}
      {projectiles.map(p => (
        p.type === 'fire' ? (
          <FireBlast 
            key={p.id}
            x={p.x + (p.direction === 'right' ? p.distanceMoved : -p.distanceMoved)}
            y={p.y}
            direction={p.direction}
            scrollX={scrollX}
            version={version}
          />
        ) : p.type === 'water' ? (
          <WaterBlast 
            key={p.id}
            x={p.x + (p.direction === 'right' ? p.distanceMoved : -p.distanceMoved)}
            y={p.y}
            direction={p.direction}
            scrollX={scrollX}
            version={version}
          />
        ) : p.type === 'wind' ? (
          <WindBlast 
            key={p.id}
            x={p.x + (p.direction === 'right' ? p.distanceMoved : -p.distanceMoved)}
            y={p.y}
            direction={p.direction}
            scrollX={scrollX}
            version={version}
          />
        ) : (
          <EarthBlast 
            key={p.id}
            x={p.x + (p.direction === 'right' ? p.distanceMoved : -p.distanceMoved)}
            y={p.y}
            direction={p.direction}
            scrollX={scrollX}
            version={version}
          />
        )
      ))}

      {/* Item de Poder (Fuego) */}
      {showPowerUp && (
        <div 
          className="absolute z-20 pointer-events-none"
          style={{
            left: `calc(50% + ${POWER_UP_POS - scrollX}px)`,
            top: `${GROUND_Y - 150}px`,
            transform: 'translateX(-50%)'
          }}
        >
          <div className="flex flex-col items-center">
             <div className="w-16 h-16 bg-red-600/40 rounded-full blur-xl animate-pulse absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
             <div className="relative w-12 h-12 bg-gradient-to-t from-orange-600 to-yellow-400 rounded-full border-2 border-white/50 shadow-[0_0_20px_rgba(255,165,0,0.8)] animate-bounce flex items-center justify-center overflow-hidden">
                <div className="text-xl">🔥</div>
             </div>
             <div className="text-[10px] text-white font-black mt-2 bg-black/60 px-2 py-0.5 rounded shadow-lg uppercase tracking-widest whitespace-nowrap">
               Poder de Fuego
             </div>
          </div>
        </div>
      )}

      {/* Item de Poder (Agua) */}
      {showWaterPowerUp && (
        <div 
          className="absolute z-20 pointer-events-none"
          style={{
            left: `calc(50% + ${WATER_POWER_UP_POS - scrollX}px)`,
            top: `${GROUND_Y - 150}px`,
            transform: 'translateX(-50%)'
          }}
        >
          <div className="flex flex-col items-center">
             <div className="w-16 h-16 bg-blue-600/40 rounded-full blur-xl animate-pulse absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
             <div className="relative w-12 h-12 bg-gradient-to-t from-blue-600 to-cyan-400 rounded-full border-2 border-white/50 shadow-[0_0_20px_rgba(0,191,255,0.8)] animate-bounce flex items-center justify-center overflow-hidden">
                <div className="text-xl">💧</div>
             </div>
             <div className="text-[10px] text-white font-black mt-2 bg-black/60 px-2 py-0.5 rounded shadow-lg uppercase tracking-widest whitespace-nowrap">
               Poder de Agua
             </div>
          </div>
        </div>
      )}

      {/* Item de Poder (Viento) */}
      {showWindPowerUp && (
        <div 
          className="absolute z-20 pointer-events-none"
          style={{
            left: `calc(50% + ${WIND_POWER_UP_POS - scrollX}px)`,
            top: `${GROUND_Y - 150}px`,
            transform: 'translateX(-50%)'
          }}
        >
          <div className="flex flex-col items-center">
             <div className="w-16 h-16 bg-white/40 rounded-full blur-xl animate-pulse absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
             <div className="relative w-12 h-12 bg-gradient-to-t from-gray-200 to-white rounded-full border-2 border-white/50 shadow-[0_0_20px_rgba(255,255,255,0.8)] animate-bounce flex items-center justify-center overflow-hidden">
                <div className="text-xl">🌬️</div>
             </div>
             <div className="text-[10px] text-white font-black mt-2 bg-black/60 px-2 py-0.5 rounded shadow-lg uppercase tracking-widest whitespace-nowrap">
               Poder de Viento
             </div>
          </div>
        </div>
      )}

      {/* Item de Poder (Tierra) */}
      {showEarthPowerUp && (
        <div 
          className="absolute z-20 pointer-events-none"
          style={{
            left: `calc(50% + ${EARTH_POWER_UP_POS - scrollX}px)`,
            top: `${GROUND_Y - 150}px`,
            transform: 'translateX(-50%)'
          }}
        >
          <div className="flex flex-col items-center">
             <div className="w-16 h-16 bg-amber-900/40 rounded-full blur-xl animate-pulse absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
             <div className="relative w-12 h-12 bg-gradient-to-t from-amber-900 to-amber-600 rounded-full border-2 border-white/50 shadow-[0_0_20px_rgba(139,69,19,0.8)] animate-bounce flex items-center justify-center overflow-hidden">
                <div className="text-xl">⛰️</div>
             </div>
             <div className="text-[10px] text-white font-black mt-2 bg-black/60 px-2 py-0.5 rounded shadow-lg uppercase tracking-widest whitespace-nowrap">
               Poder de Tierra
             </div>
          </div>
        </div>
      )}

      {/* Item de Poder (Agua) */}
      {showWaterPowerUp && (
        <div 
          className="absolute z-20 pointer-events-none"
          style={{
            left: `calc(50% + ${WATER_POWER_UP_POS - scrollX}px)`,
            top: `${GROUND_Y - 150}px`,
            transform: 'translateX(-50%)'
          }}
        >
          <div className="flex flex-col items-center">
             <div className="w-16 h-16 bg-blue-600/40 rounded-full blur-xl animate-pulse absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
             <div className="relative w-12 h-12 bg-gradient-to-t from-blue-600 to-cyan-400 rounded-full border-2 border-white/50 shadow-[0_0_20px_rgba(0,191,255,0.8)] animate-bounce flex items-center justify-center overflow-hidden">
                <div className="text-xl">💧</div>
             </div>
             <div className="text-[10px] text-white font-black mt-2 bg-black/60 px-2 py-0.5 rounded shadow-lg uppercase tracking-widest whitespace-nowrap">
               Poder de Agua
             </div>
          </div>
        </div>
      )}

      {/* Controles Táctiles (Sólo visibles/activos si hay toque o en móvil) */}
      <div className="absolute inset-x-0 bottom-0 top-0 z-[200] flex pointer-events-none text-white/40 font-black">
        {/* LADO IZQUIERDO: Caminar Izquierda + Saltar */}
        <div className="relative w-1/2 h-full flex flex-col justify-end p-8 pointer-events-none">
          <div 
            className="absolute inset-0 pointer-events-auto active:bg-white/5 transition-colors cursor-pointer"
            onTouchStart={() => pressedKeys.current.add('a')}
            onTouchEnd={() => pressedKeys.current.delete('a')}
            onMouseDown={() => pressedKeys.current.add('a')}
            onMouseUp={() => pressedKeys.current.delete('a')}
          />
          <div 
            className="w-32 h-32 pointer-events-auto active:bg-yellow-400/30 rounded-full border-4 border-dashed border-white/20 flex items-center justify-center transition-all active:scale-95 bg-black/40 backdrop-blur-md relative z-50 mb-10"
            onTouchStart={(e) => {
              e.preventDefault();
              pressedKeys.current.add(' ');
            }}
            onTouchEnd={() => pressedKeys.current.delete(' ')}
          >
            SALTAR
          </div>
        </div>
        
        {/* LADO DERECHO: Caminar Derecha + Atacar */}
        <div className="relative w-1/2 h-full flex flex-col items-end justify-end p-8 pointer-events-none">
          <div 
            className="absolute inset-0 pointer-events-auto active:bg-white/5 transition-colors cursor-pointer"
            onTouchStart={() => pressedKeys.current.add('d')}
            onTouchEnd={() => pressedKeys.current.delete('d')}
            onMouseDown={() => pressedKeys.current.add('d')}
            onMouseUp={() => pressedKeys.current.delete('d')}
          />
          <div 
            className="w-32 h-32 pointer-events-auto active:bg-red-500/30 rounded-full border-4 border-dashed border-red-500/40 flex items-center justify-center transition-all active:scale-95 bg-black/40 backdrop-blur-md relative z-50 mb-10"
            onTouchStart={(e) => {
              e.preventDefault();
              pressedKeys.current.add('attack_button');
            }}
            onTouchEnd={() => pressedKeys.current.delete('attack_button')}
            onMouseDown={() => pressedKeys.current.add('attack_button')}
            onMouseUp={() => pressedKeys.current.delete('attack_button')}
          >
            ATACAR
          </div>
        </div>
      </div>

      {/* Shaman/Dragon Character restricted to the stone path */}
      <Character 
        x={x} 
        y={GROUND_Y + yOffset} 
        distance={scrollX}
        isMoving={isMoving} 
        isJumping={isJumping}
        isAttacking={isAttacking}
        powerUp={powerUp}
        direction={direction}
        spriteUrl={SPRITE_URL}
        jumpSpriteUrl={JUMP_SPRITE_URL}
        attackSpriteUrl="/atacar.png"
      />

      {/* Foreground (Primer Plano) - En frente del personaje pero detrás del UI */}
      <div 
        id="pixel-foreground"
        className="absolute inset-0 w-[400%] h-full pointer-events-none z-[80]"
        style={{
          backgroundImage: `url(${FG_URL})`,
          backgroundSize: 'auto 100%',
          backgroundRepeat: 'repeat-x',
          // El foreground se mueve más rápido (Parallax 2x) para dar mucha profundidad
          backgroundPosition: `${-scrollX * 2}px center`,
          imageRendering: 'pixelated',
        }}
      />

      {/* Controller UI - SIEMPRE AL FRENTE */}
      <div className="absolute top-8 left-8 flex flex-col gap-2 z-[200]">
        <h1 className="text-white text-3xl font-bold tracking-tighter drop-shadow-lg uppercase italic bg-black/40 px-4 py-2 rounded-sm border-l-4 border-yellow-400">
          Selva Ancestral
        </h1>
        <div className="text-xs text-white/70 font-mono flex flex-col gap-1 items-start bg-black/30 w-fit px-3 py-2 rounded-lg backdrop-blur-sm">
          {powerUp === 'fire' && (
             <div className="flex items-center gap-2 text-orange-400 font-black animate-pulse mb-1">
               <span className="w-2 h-2 bg-orange-500 rounded-full" />
               PODER DE FUEGO ACTIVO
             </div>
          )}
          {powerUp === 'water' && (
             <div className="flex items-center gap-2 text-blue-400 font-black animate-pulse mb-1">
               <span className="w-2 h-2 bg-blue-500 rounded-full" />
               PODER DE AGUA ACTIVO
             </div>
          )}
          {powerUp === 'wind' && (
             <div className="flex items-center gap-2 text-white font-black animate-pulse mb-1">
               <span className="w-2 h-2 bg-white rounded-full" />
               PODER DE VIENTO ACTIVO
             </div>
          )}
          {powerUp === 'earth' && (
             <div className="flex items-center gap-2 text-amber-500 font-black animate-pulse mb-1">
               <span className="w-2 h-2 bg-amber-700 rounded-full" />
               PODER DE TIERRA ACTIVO
             </div>
          )}
          <div className="flex items-center gap-2">
            <span className="animate-pulse w-2 h-2 bg-green-400 rounded-full" />
            A / D PARA CAMINAR
          </div>
          <div className="flex items-center gap-2">
            <span className="animate-pulse w-2 h-2 bg-yellow-400 rounded-full" />
            W / ESPACIO PARA SALTAR
          </div>
          <div className="flex items-center gap-2">
            <span className="animate-pulse w-2 h-2 bg-red-400 rounded-full" />
            K / ENTER PARA ATACAR
          </div>
          <div className="text-[10px] opacity-60">
            USA BOTONES EN PANTALLA
          </div>
        </div>
      </div>
    </div>
  );
};
