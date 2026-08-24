import React from 'react';
import { motion } from 'motion/react';

export const AmbientPastelBackground: React.FC = () => {
  return (
    <div
      id="ambient-pastel-background"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
      aria-hidden="true"
    >
      {/* Top Left - Luminous Pastel Yellow Glow */}
      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.45, 0.75, 0.45],
          x: [0, 25, 0],
          y: [0, -25, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 -left-28 w-[450px] h-[450px] rounded-full bg-[#FEF9C3] blur-3xl opacity-60"
      />

      {/* Bottom Right - Soft Pastel Rose / Pink Glow */}
      <motion.div
        animate={{
          scale: [1, 1.22, 1],
          opacity: [0.45, 0.8, 0.45],
          x: [0, -35, 0],
          y: [0, 30, 0]
        }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-28 -right-28 w-[500px] h-[500px] rounded-full bg-[#FCE7F3] blur-3xl opacity-65"
      />

      {/* Top Right - Airy Sky Blue Glow */}
      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.35, 0.65, 0.35],
          x: [0, 20, 0],
          y: [0, 25, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-1/4 -right-24 w-[420px] h-[420px] rounded-full bg-[#E0F2FE] blur-3xl opacity-50"
      />

      {/* Bottom Left - Soft Lavender Glow */}
      <motion.div
        animate={{
          scale: [1, 1.16, 1],
          opacity: [0.35, 0.65, 0.35],
          x: [0, -25, 0],
          y: [0, -20, 0]
        }}
        transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute bottom-1/3 -left-24 w-[400px] h-[400px] rounded-full bg-[#EDE9FE] blur-3xl opacity-55"
      />

      {/* Center Subtle Warm Peach Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#FFF1EE] blur-3xl opacity-30 pointer-events-none" />
    </div>
  );
};
