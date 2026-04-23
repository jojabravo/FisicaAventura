import { motion } from "motion/react";

interface TitleScreenProps {
  onStart: () => void;
}

export const TitleScreen = ({ onStart }: TitleScreenProps) => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#050510] font-sans">
      {/* Imagen de fondo Mundos - El Mapa ahora es el centro visual */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("/MundosCaciqueV2.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.7) contrast(1.1)'
        }}
      />

      {/* Brillos Gaming en las esquinas */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500/10 via-transparent to-orange-500/10 pointer-events-none" />

      {/* 1. TÍTULO / LOGO (Arriba Izquierda) */}
      <motion.div 
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="absolute top-8 left-8 md:top-12 md:left-12 z-30"
      >
        <div className="bg-blue-600/90 text-white text-[10px] font-black px-3 py-1 rounded-sm uppercase tracking-widest mb-2 w-fit">
          Proyecto Saber 11
        </div>
        <h1 className="text-white text-4xl md:text-6xl font-black tracking-tighter leading-none uppercase italic border-l-8 border-yellow-500 pl-4 drop-shadow-xl">
          FÍSICA <br />
          <span className="text-yellow-400">AVENTURA</span>
        </h1>
      </motion.div>

      {/* 2. ACCIÓN (Abajo Izquierda) */}
      <motion.div 
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-12 left-8 md:bottom-20 md:left-12 z-30 max-w-sm"
      >
        <p className="text-white/80 text-sm md:text-lg mb-6 leading-tight drop-shadow-lg font-medium italic">
          "Acompaña al Cacique Niquía y domina las leyes que mueven el mundo."
        </p>
        <motion.button
          whileHover={{ scale: 1.05, filter: "brightness(1.2)" }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="group relative px-10 py-5 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-black text-xl md:text-2xl rounded-2xl shadow-[0_15px_30px_rgba(0,0,0,0.4)] transition-all uppercase tracking-tighter cursor-pointer overflow-hidden"
        >
          <div className="relative z-10 flex items-center gap-3">
            ¡INGRESAR AHORA!
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current stroke-[3]">
              <path d="M5 12h14m-7-7 7 7-7 7" />
            </svg>
          </div>
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform" />
        </motion.button>
      </motion.div>

      {/* 3. CACIQUE (Abajo Derecha - Gigante pero fuera del camino) */}
      <div className="absolute bottom-0 right-0 z-20 w-[60%] md:w-[55%] h-full flex items-end justify-end pointer-events-none">
        
        {/* Burbuja Glassmorphism */}
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, type: "spring" }}
          className="absolute top-[25%] left-[-10%] md:left-[-30%] z-40 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl rounded-br-none shadow-2xl max-w-[220px] md:max-w-[300px]"
        >
          <p className="text-white text-sm md:text-xl font-bold italic leading-tight">
            "¿Eres lo suficientemente valiente para este reto físico?"
          </p>
          <div className="absolute bottom-[-10px] right-0 w-6 h-6 bg-white/10 border-r border-b border-white/20 rotate-45" />
        </motion.div>

        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full h-[95%] md:h-[105%] relative scale-[1.2] origin-bottom-right"
        >
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: 'url("/cacique.png")',
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'bottom right',
              filter: 'drop-shadow(-30px 0 60px rgba(0,0,0,0.7))'
            }}
          />
        </motion.div>
      </div>

      {/* Overlay inferior de seguridad */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050510] to-transparent z-10" />
    </div>
  );
};
