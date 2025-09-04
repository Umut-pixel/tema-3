"use client";

import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import MagneticButton from './MagneticButton';
import HeroSlider from './HeroSlider';

/**
 * Hero section with animated text and CTA
 * Split text animation with staggered reveals
 */
export default function Hero() {
  const titleWords = "Geleceği Birlikte".split(" ");
  const subtitleWords = "Yüksek performanslı, modern web çözümleri ile geleceği şekillendiriyoruz".split(" ");

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background slider */}
      <HeroSlider
        slides={[
          { id: 1, image: "/Resimler/img1.jpeg", alt: "Hero slide 1" },
          { id: 2, image: "/Resimler/img2.jpeg", alt: "Hero slide 2" },
          { id: 3, image: "/Resimler/img3.jpeg", alt: "Hero slide 3" },
          { id: 4, image: "/Resimler/img4.jpeg", alt: "Hero slide 4" },
        ]}
        autoPlayInterval={5000}
        transitionDurationMs={1200}
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/30" aria-hidden />

      {/* Content */}
      <div className="container mx-auto px-6 text-center absolute inset-0 z-10 flex flex-col items-center justify-center">
        {/* Main Title */}
        <div className="mb-8">
          {titleWords.map((word, index) => (
            <motion.span
              key={index}
              className={`inline-block text-6xl md:text-8xl font-bold mr-4 ${word.toLowerCase() === 'birlikte' ? 'gradient-text' : 'text-white'}`}
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              {word}
            </motion.span>
          ))}
        </div>

        {/* Subtitle */}
        <div className="mb-12 max-w-3xl mx-auto">
          {subtitleWords.map((word, index) => (
            <motion.span
              key={index}
              className="inline-block text-lg md:text-xl text-gray-100 mr-2"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: titleWords.length * 0.1 + index * 0.05,
                ease: "easeOut",
              }}
            >
              {word}
            </motion.span>
          ))}
        </div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: titleWords.length * 0.1 + subtitleWords.length * 0.05 + 0.3,
            ease: "easeOut",
          }}
        >
          <MagneticButton
            className="px-8 py-4 bg-blue-600 text-white rounded-full font-semibold flex items-center space-x-2 hover:bg-blue-700 transition-colors animate-dark-glow"
            onClick={() => {
              const element = document.querySelector('#features');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>Keşfet</span>
            <ArrowRight size={20} />
          </MagneticButton>

          <MagneticButton
            className="px-8 py-4 border-2 border-white/70 text-white rounded-full font-semibold flex items-center space-x-2 hover:border-blue-300 hover:text-blue-200 transition-colors"
            onClick={() => {
              // Video modal açma işlemi
              console.log('Video açıldı');
            }}
          >
            <Play size={20} />
            <span>Demo İzle</span>
          </MagneticButton>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
        >
          <motion.div
            className="w-6 h-10 border-2 border-white/70 rounded-full flex justify-center"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1 h-3 bg-white/70 rounded-full mt-2"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}