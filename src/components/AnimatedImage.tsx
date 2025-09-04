"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

interface AnimatedImageProps {
  src: string;
  alt: string;
  className?: string;
  animationType?: 'float' | 'pulse' | 'rotate' | 'scale' | 'slide';
  delay?: number;
  duration?: number;
}

/**
 * Animasyonlu resim bileşeni
 * Farklı animasyon türleri ile resimleri canlandırır
 */
export default function AnimatedImage({ 
  src, 
  alt, 
  className = "",
  animationType = 'float',
  delay = 0,
  duration = 3
}: AnimatedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  const getAnimationVariants = () => {
    switch (animationType) {
      case 'float':
        return {
          animate: {
            y: [0, -10, 0],
            transition: {
              duration: duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: delay
            }
          }
        };
      case 'pulse':
        return {
          animate: {
            scale: [1, 1.05, 1],
            transition: {
              duration: duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: delay
            }
          }
        };
      case 'rotate':
        return {
          animate: {
            rotate: [0, 5, -5, 0],
            transition: {
              duration: duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: delay
            }
          }
        };
      case 'scale':
        return {
          animate: {
            scale: [1, 1.1, 1],
            transition: {
              duration: duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: delay
            }
          }
        };
      case 'slide':
        return {
          animate: {
            x: [0, 10, -10, 0],
            transition: {
              duration: duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: delay
            }
          }
        };
      default:
        return {};
    }
  };

  return (
    <motion.div
      className={`relative overflow-hidden rounded-lg ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ 
        opacity: isLoaded ? 1 : 0, 
        scale: isLoaded ? 1 : 0.8 
      }}
      transition={{ duration: 0.6, delay: delay }}
      {...getAnimationVariants()}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        onLoad={() => setIsLoaded(true)}
        priority={delay < 0.5}
      />
      
      {/* Hover efekti */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0"
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}
