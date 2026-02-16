'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { RedEnvelope } from '@/lib/api';
import confetti from 'canvas-confetti';
import { useEffect, useState } from 'react';

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: RedEnvelope | null;
}

const BACKGROUND_IMAGES = [
  'hình nền tết (13).png',
  'hình nền tết (22).png',
  'hình nền tết (23).png',
  'hình nền tết (24).png',
  'hình nền tết (25).png',
  'hình nền tết (26).png',
  'hình nền tết (27).png',
  'hình nền tết (28).png',
  'hình nền tết (29).png',
  'hình nền tết (30).png',
  'hình nền tết (31).png',
  'hình nền tết (33).png',
  'hình nền tết (37).png',
  'hình nền tết (38).png',
  'hình nền tết (40).png',
  'hình nền tết (45).png',
  'hình nền tết (46).png'
];

export const ResultModal = ({ isOpen, onClose, data }: ResultModalProps) => {
  const [bgImage, setBgImage] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      // Pick random background
      const randomBg = BACKGROUND_IMAGES[Math.floor(Math.random() * BACKGROUND_IMAGES.length)];
      setBgImage(`/bg-results/${randomBg}`);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && data) {
      if (data.amount >= 50000) {
        // Fireworks effect for big wins
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval = setInterval(function() {
          const timeLeft = animationEnd - Date.now();

          if (timeLeft <= 0) {
            return clearInterval(interval);
          }

          const particleCount = 50 * (timeLeft / duration);
          // Fireworks from multiple sources
          confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
          confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
          confetti({ ...defaults, particleCount, origin: { x: 0.5, y: 0.5 }, spread: 360, scalar: 1.2 }); // Center burst
        }, 250);

        return () => clearInterval(interval);
      } else {
        // Simple confetti for normal wins
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }
  }, [isOpen, data]);

  if (!data) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ scale: 0.5, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.5, opacity: 0, y: 100 }}
            className="relative p-16 rounded-2xl shadow-2xl max-w-md w-full text-center border-4 border-yellow-500 overflow-hidden"
            style={{
                backgroundImage: `url('${bgImage}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
          >
             {/* Dark overlay to ensure text readability */}
             <div className="absolute inset-0 bg-black/40 z-0 m-6 rounded-2xl"></div>

            <div className="relative z-10">
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-500 to-yellow-300 text-red-900 font-bold px-8 py-3 rounded-full shadow-lg text-xl uppercase whitespace-nowrap border-2 border-white/50">
                Chúc Mừng Năm Mới
                </div>

                <div className="mt-12 space-y-10 pt-9">
                <div className="text-yellow-100 text-xl font-medium drop-shadow-md italic">
                    {data.message}
                </div>

                <div className="py-2">
                    <span className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-yellow-600 drop-shadow-sm filter">
                    {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(data.amount)}
                    </span>
                </div>

                <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl inline-block shadow-2xl mx-auto border-4 border-yellow-400/50">
                    <img 
                    src={data.qrCode} 
                    alt="QR Code nhận quà" 
                    className="w-48 h-48 object-contain"
                    />
                    <p className="text-red-800 text-xs mt-2 font-bold">Quét mã nhận lộc</p>
                </div>

                {data.link && (
                    <div className="mt-2">
                    <a 
                        href={data.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-yellow-300 hover:text-white underline text-sm transition-colors"
                    >
                        Hoặc bấm vào đây để nhận
                    </a>
                    </div>
                )}

                <button
                    onClick={onClose}
                    className="w-full bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-400 hover:to-amber-400 text-red-900 font-bold py-3 px-6 rounded-xl transition-all shadow-lg active:scale-95 border-2 border-yellow-200/50"
                >
                    Nhận Lộc Ngay
                </button>
                </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
