import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export const BackgroundMusic = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // NOTA: Reemplazar 'musica_selva.mp3' con el archivo real una vez subido
  const AUDIO_URL = "/musica_selva.mp3"; 

  useEffect(() => {
    const audio = new Audio(AUDIO_URL);
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;

    audio.onerror = (e) => {
      console.error("Error al cargar el archivo de audio. Asegúrate de que '/public/musica_selva.mp3' existe.", e);
    };

    return () => {
      audio.pause();
      audio.src = ""; // Liberar recursos
      audioRef.current = null;
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(err => {
          console.error("Error al reproducir audio:", err);
          alert("No se pudo reproducir la música. Por favor, asegúrate de haber subido el archivo 'musica_selva.mp3' a la carpeta public.");
        });
    }
  };

  return (
    <div className="fixed top-8 right-32 z-[250]">
      <button
        onClick={toggleMusic}
        className="flex items-center gap-2 bg-black/40 backdrop-blur-md border-2 border-white/20 p-3 rounded-full hover:bg-black/60 transition-all text-white shadow-xl group"
        title={isPlaying ? "Silenciar música" : "Activar música"}
      >
        {isPlaying ? (
          <Volume2 className="w-6 h-6 animate-pulse" />
        ) : (
          <VolumeX className="w-6 h-6 opacity-60" />
        )}
        <span className="text-[10px] font-black uppercase tracking-tighter max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap px-0 group-hover:px-2">
          {isPlaying ? "Música ON" : "Música OFF"}
        </span>
      </button>
    </div>
  );
};
