'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface RedEnvelopeProps {
  index: number;
  onClick: () => void;
  disabled?: boolean;
}

export const RedEnvelope = ({ index, onClick, disabled }: RedEnvelopeProps) => {
  const [isHovered, setIsHovered] = useState(false);

  // Random position for "hanging" on the tree
  // In a real app, these would be passed from parent to avoid hydration mismatch
  // adhering to a static layout for now to be safe, or we can use generic styles
  
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
      whileTap={{ scale: 0.9 }}
      initial={{ y: -50, opacity: 0 }}
      animate={{ 
        y: 0, 
        opacity: 1,
        rotate: [0, 2, 0, -2, 0] // Gentle sway
      }}
      transition={{ 
        y: { type: "spring", stiffness: 200, damping: 15, delay: index * 0.1 },
        opacity: { duration: 0.5, delay: index * 0.1 },
        rotate: {
          repeat: Infinity,
          duration: 3 + (index % 3), // Varied duration based on index
          ease: "easeInOut",
          delay: index * 0.2 // Varied start delay
        }
      }}
      exit={{ 
        scale: 0, 
        opacity: 0, 
        y: -20,
        transition: { duration: 0.5 } 
      }}
      className={cn(
        "relative w-16 h-24 md:w-20 md:h-28 cursor-pointer transition-all duration-300 hover:shadow-[0_0_25px_rgba(253,224,71,0.6)] hover:brightness-110",
        disabled && "opacity-50 grayscale cursor-not-allowed"
      )}
    >
      {/* Envelope Body */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-600 to-red-700 rounded-lg shadow-lg border-2 border-red-800 flex items-center justify-center overflow-hidden transition-colors hover:border-yellow-400">
        {/* Decorative pattern */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('/pattern.png')] bg-repeat" />
        
        {/* Gold Accent */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-8 h-8 md:w-10 md:h-10 border-2 border-yellow-400 rounded-full flex items-center justify-center bg-red-800">
          <span className="text-yellow-400 font-bold text-xs md:text-sm">Tết</span>
        </div>

        {/* Bottom flap design */}
        <div className="absolute bottom-0 w-full h-8 bg-gradient-to-t from-red-800 to-transparent opacity-50" />
      </div>
      
      {/* Hanging string */}
      <div className="absolute -top-8 left-1/2 w-0.5 h-8 bg-yellow-600/50 -z-10" />
    </motion.button>
  );
};
