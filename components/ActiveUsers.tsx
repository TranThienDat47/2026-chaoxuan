'use client';

import { useEffect, useState } from 'react';
import { socket } from '@/lib/socket';
import { motion } from 'framer-motion';

export const ActiveUsers = () => {
  const [activeCount, setActiveCount] = useState<number>(0);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const onConnect = () => setIsConnected(true);
    const onDisconnect = () => setIsConnected(false);
    
    // Listen for active user updates
    const handleActiveUsers = (count: number) => {
      setActiveCount(count);
    };

    if (socket.connected) {
      setIsConnected(true);
    }

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('activeUsers', handleActiveUsers);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('activeUsers', handleActiveUsers);
    };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 right-4 z-50 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-yellow-500/30 text-yellow-100 flex items-center gap-2 shadow-lg"
    >
      <span className="relative flex h-3 w-3">
        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'} opacity-75`}></span>
        <span className={`relative inline-flex rounded-full h-3 w-3 ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></span>
      </span>
      <span className="font-mono font-bold text-sm">
        {activeCount} đang tham gia
      </span>
    </motion.div>
  );
};
