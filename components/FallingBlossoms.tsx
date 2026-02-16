'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const FLOWER_COUNT = 40; // Increased count for more density

export const FallingBlossoms = () => {
  const [flowers, setFlowers] = useState<Array<{ id: number; left: number; delay: number; duration: number; size: number; variant: 'pink' | 'white' }>>([]);

  useEffect(() => {
    // Generate random flowers on client side to avoid hydration mismatch
    const newFlowers = Array.from({ length: FLOWER_COUNT }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // Random horizontal position
      delay: Math.random() * 5, // Random start delay
      duration: 10 + Math.random() * 10, // Random fall duration (10-20s)
      size: 15 + Math.random() * 20, // Random size
      variant: (Math.random() > 0.4 ? 'pink' : 'white') as 'pink' | 'white', // 60% pink, 40% white
    }));
    setFlowers(newFlowers);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {flowers.map((flower) => {
        // Define colors based on variant
        const color1 = flower.variant === 'pink' ? '#ff9999' : '#ffffff';
        const color2 = flower.variant === 'pink' ? '#ffb7b2' : '#fff0f5'; // LavenderBlush for white shading
        
        return (
        <motion.div
          key={flower.id}
          initial={{ y: -50, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: '110vh',
            x: [0, 50, -50, 20], // Swaying path
            opacity: [0, 1, 1, 0], // Fade in then out
            rotate: 360,
          }}
          transition={{
            duration: flower.duration,
            delay: flower.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: 'absolute',
            left: `${flower.left}%`,
            width: flower.size,
            height: flower.size,
          }}
        >
            {/* Peach Blossom SVG */}
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(0 0 2px rgba(0,0,0,0.1))' }}>
              <path d="M50 50 C50 20 20 20 20 50 C20 80 50 80 50 50 Z" fill={color1} transform="rotate(0 50 50)" />
              <path d="M50 50 C50 20 80 20 80 50 C80 80 50 80 50 50 Z" fill={color2} transform="rotate(72 50 50)" />
              <path d="M50 50 C50 20 80 20 80 50 C80 80 50 80 50 50 Z" fill={color1} transform="rotate(144 50 50)" />
              <path d="M50 50 C50 20 80 20 80 50 C80 80 50 80 50 50 Z" fill={color2} transform="rotate(216 50 50)" />
              <path d="M50 50 C50 20 80 20 80 50 C80 80 50 80 50 50 Z" fill={color1} transform="rotate(288 50 50)" />
              <circle cx="50" cy="50" r="10" fill="#ffeebb" />
            </svg>
        </motion.div>
      )})}
    </div>
  );
};
