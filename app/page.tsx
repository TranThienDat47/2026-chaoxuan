'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <main className="min-h-screen bg-[url('/bg-1.jpg')] bg-cover bg-center flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-yellow-600 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 space-y-8 container-bg"
      >
        <motion.h1 
          className="text-5xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-yellow-600 drop-shadow-sm font-serif"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          Xuân 2026
        </motion.h1>
        
        <p className="text-xl md:text-1xl text-yellow-100 font-light max-w-lg mx-auto leading-relaxed container-sub-title px-6">
          Chào mừng năm mới Bính Ngọ! <br/>
          Rước lộc về nhà - Cả năm may mắn
        </p>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link 
            href="/tree" 
            className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-600 text-red-900 font-bold text-xl py-4 px-12 rounded-full shadow-[0_0_20px_rgba(234,179,8,0.5)] hover:shadow-[0_0_40px_rgba(234,179,8,0.7)] transition-all border-2 border-yellow-200"
          >
            Hái Lộc Ngay
          </Link>
        </motion.div>
      </motion.div>
      
      {/* Floating petals effect - Simplified css animation could be added here */}
    </main>
  );
}
