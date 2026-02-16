'use client';

import { useState, useEffect } from 'react';
import { NotificationModal } from '@/components/NotificationModal';
import { RedEnvelope as RedEnvelopeComponent } from '@/components/RedEnvelope';
import { ResultModal } from '@/components/ResultModal';
import { claimRedEnvelope, RedEnvelope, getStats } from '@/lib/api';
import { socket } from '@/lib/socket';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import axios from 'axios';

// Mock positions for the envelopes on the tree
// In a real app, these should be calculated based on the tree image or responsive layout
const ENVELOPE_POSITIONS = [
  { top: '20%', left: '30%' },
  { top: '25%', left: '60%' },
  { top: '35%', left: '45%' },
  { top: '40%', left: '20%' },
  { top: '45%', left: '75%' },
  { top: '55%', left: '35%' },
  { top: '60%', left: '65%' },
  { top: '70%', left: '50%' },
  { top: '30%', left: '80%' },
  { top: '50%', left: '15%' },
];

export default function TreePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [claimResult, setClaimResult] = useState<RedEnvelope | null>(null);
  const [loading, setLoading] = useState(false);
  const [claimingIndex, setClaimingIndex] = useState<number | null>(null);
  const [envelopeCount, setEnvelopeCount] = useState(0);
  const [availableIndices, setAvailableIndices] = useState<number[]>([]);
  const [notification, setNotification] = useState<{ isOpen: boolean; message: string; type: 'info' | 'error' | 'success' }>({
    isOpen: false,
    message: '',
    type: 'info'
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const stats = await getStats();
        // Use the indices from server
        setAvailableIndices(stats.indices || []);
        setEnvelopeCount(stats.remaining);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
        // Fallback: show first 10 if error
        setAvailableIndices(Array.from({ length: 10 }, (_, i) => i));
      }
    };

    fetchStats();

    // Polling fallback (every 2 seconds)
    const pollInterval = setInterval(fetchStats, 2000);

    // Socket listeners
    const handleEnvelopeUpdate = (data: { remaining: number; indices: number[] }) => {
       console.log('Socket update received:', data);
       setEnvelopeCount(data.remaining);
       if (data.indices) {
           setAvailableIndices(data.indices);
       }
    };

    const handleEnvelopeClaimed = (data: { envelopeId: string }) => {
        // Optional
    };

    socket.on('envelopeUpdate', handleEnvelopeUpdate);
    socket.on('envelopeClaimed', handleEnvelopeClaimed);

    return () => {
        clearInterval(pollInterval);
        socket.off('envelopeUpdate', handleEnvelopeUpdate);
        socket.off('envelopeClaimed', handleEnvelopeClaimed);
    };
  }, []); // Only run once on mount

  const handleClaim = async (index: number) => {
    // Check local storage first for immediate feedback (UX only, security is backend)
    if (localStorage.getItem('hasClaimedRedEnvelope')) {
        setNotification({
            isOpen: true,
            message: 'Tham lam quá nha! Bạn đã nhận lì xì rồi!',
            type: 'error'
        });
        return;
    }

    if (loading || claimingIndex !== null) return;

    try {
      setLoading(true);
      setClaimingIndex(index);
      
      const result = await claimRedEnvelope();
      
      setClaimResult(result);
      setModalOpen(true);
      
      // Save to local storage
      localStorage.setItem('hasClaimedRedEnvelope', 'true');
      
      // Optimistic update: Remove the claimed envelope immediately
      setAvailableIndices(prev => prev.filter(i => i !== index));
      setEnvelopeCount(prev => Math.max(0, prev - 1));
      
    } catch (error: any) {
      console.error('Failed to claim:', error);
      
      if (axios.isAxiosError(error) && error.response?.status === 400) {
        setNotification({
            isOpen: true,
            message: 'Tham lam quá nha! ' + (error.response.data.message || 'Bạn đã nhận rồi.'),
            type: 'error'
        });
        // If backend says we claimed, ensure local storage knows too
        localStorage.setItem('hasClaimedRedEnvelope', 'true');
      } else {
        setNotification({
            isOpen: true,
            message: 'Ôi hỏng! Lì xì đã hết hoặc có lỗi xảy ra. Hãy thử lại sau nhé!',
            type: 'error'
        });
      }
    } finally {
      setLoading(false);
      setClaimingIndex(null); 
    }
  };

  return (
    <main className="min-h-screen bg-red-900 relative overflow-hidden">
      {/* Background with Tree Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: "url('/bg-2.jpg')" }}
      />
      
      {/* Overlay gradient for better text visibility if needed */}
      <div className="absolute inset-0 bg-black/20 z-0 pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 p-4 flex justify-between items-center">
        <Link 
          href="/"
          className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full transition-colors font-medium border border-white/30"
        >
          ← Trang Chủ
        </Link>
        <div className="bg-yellow-500/90 text-red-900 px-6 py-2 rounded-full font-bold shadow-lg border-2 border-yellow-300">
          Cây Lì Xì Tài Lộc
        </div>
      </header>

      {/* Tree Area with Envelopes */}
      <div className="relative z-10 w-full h-[calc(100vh-80px)] max-w-4xl mx-auto">
        <AnimatePresence>
          {availableIndices.map((posIndex) => {
            // Note: If backend generates more than 10 envelopes, indices > 9 might exist.
            // We should only render those that we have positions for.
            // Or we handle dynamic positions? 
            // The requirement says "xếp từ bé đến lớn từ trái sang và từ trên xuống", which implies standard grid/list 
            // but we are using absolute positions on a tree image.
            // We only have 10 positions defined in ENVELOPE_POSITIONS.
            // So we only render if posIndex < ENVELOPE_POSITIONS.length.
            
                    const pos = ENVELOPE_POSITIONS[posIndex];
            if (!pos) return null; // Skip if no position for this index

                    // Generate random animation parameters based on index to start
                    // We can use the index to seed the random-like behavior so it's consistent across renders if needed,
                    // but simple math logic is fine here since it is client-side rendered.
                    const randomDuration = 3 + (posIndex % 4) + Math.random(); 
                    const randomDelay = (posIndex % 3) * 0.5;

                    return (
                        <motion.div
                        key={posIndex}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2"
                        style={{ 
                            top: pos.top, 
                            left: pos.left,
                            transformOrigin: 'top center' // Pivot from top like hanging
                        }}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ 
                            scale: 1, 
                            opacity: 1,
                            rotate: [0, 5, 0, -5, 0], // Gentle sway
                        }}
                        exit={{ opacity: 0, scale: 0, transition: { duration: 0.5 } }}
                        transition={{
                            rotate: {
                                duration: randomDuration,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: randomDelay
                            },
                            scale: { duration: 0.5 }
                        }}
                        whileHover={{ scale: 1.1, rotate: 0 }} // Stop swaying on hover
                        whileTap={{ scale: 0.9 }}
                        >
                        <RedEnvelopeComponent
                            index={posIndex}
                            onClick={() => handleClaim(posIndex)}
                            disabled={loading && claimingIndex === posIndex}
                        />
                        </motion.div>
                    );
                })}
                </AnimatePresence>
            </div>

      {/* Result Modal */}
      <ResultModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        data={claimResult}
      />

        {/* Custom Notification Modal */}
        <NotificationModal
            isOpen={notification.isOpen}
            onClose={() => setNotification(prev => ({ ...prev, isOpen: false }))}
            message={notification.message}
            type={notification.type}
        />

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[2px]">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-yellow-400 border-t-transparent shadow-lg"></div>
        </div>
      )}
    </main>
  );
}
