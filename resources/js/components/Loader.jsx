import React from 'react';
import { motion } from 'framer-motion';

export default function Loader({ size = 'medium', color = 'green' }) {
    const dim = size === 'small' ? 24 : size === 'large' ? 64 : 40;
    const border = size === 'small' ? 2 : 4;

    return (
        <div className="flex justify-center items-center">
            <motion.div
                className={`rounded-full border-${border} border-t-${color}-600 border-${color}-200`}
                style={{ width: dim, height: dim, borderTopColor: 'currentColor' }}
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
        </div>
    );
}

export function PageLoader() {
    return (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.8, 1]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mb-4"
            >
            </motion.div>
            <Loader size="large" />
            <p className="mt-4 text-green-800 font-medium animate-pulse">Loading AgriNutria...</p>
        </div>
    );
}
