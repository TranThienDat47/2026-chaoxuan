import { motion, AnimatePresence } from 'framer-motion';

interface NotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  type?: 'info' | 'error' | 'success';
}

export const NotificationModal = ({ isOpen, onClose, message, type = 'info' }: NotificationModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            className="relative bg-gradient-to-b from-red-800 to-red-900 p-6 rounded-2xl shadow-2xl max-w-sm w-full text-center border-2 border-yellow-500"
          >
            {/* Decorative corners */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-yellow-400 opacity-50"></div>
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-yellow-400 opacity-50"></div>
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-yellow-400 opacity-50"></div>
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-yellow-400 opacity-50"></div>

            <div className="relative z-10 space-y-4">
                <div className="text-yellow-400 text-3xl mb-2">
                    {/* Icon based on type? For now just a generic festive one or info icon */}
                    ⚠️
                </div>

                <div className="text-white text-lg font-medium leading-relaxed">
                    {message}
                </div>

                <div className="pt-4">
                    <button
                        onClick={onClose}
                        className="bg-yellow-500 hover:bg-yellow-400 text-red-900 font-bold py-2 px-6 rounded-full transition-colors shadow-lg active:scale-95 border border-yellow-200"
                    >
                        Đồng ý
                    </button>
                </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
