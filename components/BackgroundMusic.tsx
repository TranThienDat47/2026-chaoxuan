'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const BackgroundMusic = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Attempt auto-play on mount
    const playAudio = async () => {
      if (audioRef.current) {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (error) {
          console.log("Autoplay blocked, waiting for user interaction");
          setIsPlaying(false);
        }
      }
    };
    
    // Add a global click listener to start music if autoplay was blocked
    const handleUserInteraction = () => {
        if (audioRef.current && audioRef.current.paused && !isPlaying) {
             playAudio();
             // Remove listener after first successful interaction to avoid restarting if user manually paused
             document.removeEventListener('click', handleUserInteraction);
        }
    }

    playAudio();
    document.addEventListener('click', handleUserInteraction);

    return () => {
        document.removeEventListener('click', handleUserInteraction);
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
      if (audioRef.current) {
          audioRef.current.muted = !isMuted;
          setIsMuted(!isMuted);
      }
  }

  return (
    <div className="fixed bottom-4 left-4 z-50 flex gap-2">
      <audio
        ref={audioRef}
        src="/radio.mp3"
        loop
        preload="auto"
      />
      
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={togglePlay}
        className={`p-3 rounded-full shadow-lg border-2 border-yellow-400 transition-all ${
            isPlaying ? 'bg-red-600 text-yellow-400 rotate-0' : 'bg-gray-800 text-gray-400'
        }`}
        title={isPlaying ? "Dừng nhạc" : "Phát nhạc"}
      >
        {isPlaying ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="6" y="4" width="4" height="16"></rect>
                <rect x="14" y="4" width="4" height="16"></rect>
            </svg>
        ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
        )}
      </motion.button>

       <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleMute}
        className={`p-3 rounded-full shadow-lg border-2 border-yellow-400 transition-all ${
            !isMuted ? 'bg-red-600 text-yellow-400' : 'bg-gray-800 text-gray-400'
        }`}
         title={isMuted ? "Bật tiếng" : "Tắt tiếng"}
      >
        {isMuted ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="1" y1="1" x2="23" y2="23"></line>
                <path d="M9 9v6a3 3 0 0 0 5.12 2.12M15 9.34V4h3"></path>
                <path d="M17 17a3 3 0 0 0 4.24-4.24"></path>
            </svg>
        ) : (
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18V5l12-2v13"></path>
                <circle cx="6" cy="18" r="3"></circle>
                <circle cx="18" cy="16" r="3"></circle>
            </svg>
        )}
      </motion.button>
    </div>
  );
};
