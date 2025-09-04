"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import Reveal from './Reveal';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  title?: string;
  subtitle?: string;
  items: FAQItem[];
}

/**
 * Sıkça Sorulan Sorular bileşeni
 * Accordion tarzında açılır/kapanır animasyonlar
 */
export default function FAQ({ title = "Sıkça Sorulan Sorular", subtitle, items }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-[#0f172a] text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Reveal y={30}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h2>
          </Reveal>
          {subtitle && (
            <Reveal y={30} delay={0.1}>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">{subtitle}</p>
            </Reveal>
          )}
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {items.map((item, index) => (
            <Reveal key={index} y={30} delay={index * 0.1}>
              <motion.div
                className="bg-[#1e293b]/80 backdrop-blur-sm border border-gray-700 rounded-lg overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.button
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-[#1e293b] transition-colors"
                  onClick={() => toggleFAQ(index)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <h3 className="text-lg font-semibold text-white pr-4">{item.question}</h3>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {openIndex === index ? (
                      <Minus className="w-6 h-6 text-blue-400" />
                    ) : (
                      <Plus className="w-6 h-6 text-blue-400" />
                    )}
                  </motion.div>
                </motion.button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6">
                        <p className="text-gray-300 leading-relaxed">{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
