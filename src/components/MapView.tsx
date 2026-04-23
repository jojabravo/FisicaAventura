import { motion } from "motion/react";
import { Lock, Unlock } from "lucide-react";

interface MapViewProps {
  onSelectLevel: (levelId: number) => void;
}

const levels = [
  { id: 1, title: "La Sabiduría del Movimiento", unlocked: true, x: "15%", y: "65%" },
  { id: 2, title: "El Poder de las Fuerzas", unlocked: false, x: "45%", y: "45%" },
  { id: 3, title: "El Aliento de los Astros", unlocked: false, x: "75%", y: "25%" },
  { id: 4, title: "El Eco del Valle", unlocked: false, x: "60%", y: "75%" },
  { id: 5, title: "El Secreto del Fuego y el Agua", unlocked: false, x: "85%", y: "65%" },
];

export const MapView = ({ onSelectLevel }: MapViewProps) => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-emerald-900 flex items-center justify-center">
      {/* El Mapa de fondo */}
      <div 
        className="absolute inset-0 opacity-80"
        style={{
          backgroundImage: 'url("/MundosCaciqueV2.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="relative z-10 w-full h-full">
        <h2 className="absolute top-6 sm:top-10 left-1/2 -translate-x-1/2 text-white text-2xl sm:text-3xl md:text-4xl font-black italic uppercase text-center drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] border-b-4 border-yellow-500 pb-2 whitespace-nowrap px-4">
          MAPA DE LA FÍSICA-AVENTURA
        </h2>

        {levels.map((level) => (
          <motion.div
            key={level.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: level.id * 0.2 }}
            className="absolute -translate-x-1/2 -translate-y-1/2 group"
            style={{ left: level.x, top: level.y }}
          >
            {/* Nodo del Nivel */}
            <div className="relative flex flex-col items-center">
              <motion.button
                disabled={!level.unlocked}
                onClick={() => onSelectLevel(level.id)}
                whileHover={level.unlocked ? { scale: 1.2 } : {}}
                whileTap={level.unlocked ? { scale: 0.9 } : {}}
                className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shadow-2xl transition-all border-4 
                  ${level.unlocked 
                    ? "bg-yellow-500 border-white animate-pulse shadow-yellow-500/50 cursor-pointer" 
                    : "bg-gray-800 border-gray-600 opacity-80 cursor-not-allowed"}`}
              >
                {level.unlocked ? (
                  <Unlock size={24} className="text-black sm:w-8 sm:h-8" />
                ) : (
                  <div className="relative">
                    <Lock size={20} className="text-gray-400 sm:w-8 sm:h-8" />
                    {/* Cadenas decorativas Simbolizadas */}
                    <div className="absolute inset-0 -m-3 sm:-m-4 border-2 sm:border-4 border-gray-500 rounded-full opacity-20 rotate-45" />
                    <div className="absolute inset-0 -m-3 sm:-m-4 border-2 sm:border-4 border-gray-500 rounded-full opacity-20 -rotate-45" />
                  </div>
                )}
              </motion.button>
              
              {/* Etiqueta del Nivel */}
              <div className={`mt-2 sm:mt-3 px-2 sm:px-4 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-xs md:text-sm font-bold shadow-lg border backdrop-blur-md whitespace-nowrap
                ${level.unlocked 
                  ? "bg-yellow-500/90 text-black border-white" 
                  : "bg-black/60 text-gray-400 border-gray-700"}`}>
                Módulo {level.id}
                <span className="hidden sm:inline">: {level.title}</span>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Botón Volver (Estilizado) */}
        <button 
          onClick={() => window.location.reload()}
          className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 text-white/50 hover:text-white transition-colors underline uppercase text-[10px] sm:text-xs font-bold"
        >
          Portada
        </button>
      </div>

      {/* Cacique en circulo como guía - Mas pequeño en móvil */}
      <div className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 z-20 flex items-center gap-2 sm:gap-4 bg-black/80 sm:bg-black/60 p-2 sm:p-4 rounded-xl sm:rounded-2xl border-2 border-yellow-500/30 backdrop-blur-sm shadow-2xl max-w-[200px] sm:max-w-sm">
        <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-full border-2 border-yellow-500 overflow-hidden shrink-0">
          <img src="/cacique.png" className="w-full h-full object-cover" />
        </div>
        <div className="text-white text-[10px] sm:text-xs leading-tight italic font-medium">
          "¡Ánimo! Empieza el Módulo 1."
        </div>
      </div>
    </div>
  );
};
