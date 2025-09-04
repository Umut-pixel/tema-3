"use client";

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

/**
 * Responsive header with smooth scroll navigation
 * Mobile menu with animations
 */
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [onHero, setOnHero] = useState(true);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const computeOnHero = () => {
      setScrolled(window.scrollY > 50);

      const hero = document.getElementById('hero');
      if (!hero) return;

      const rect = hero.getBoundingClientRect();
      const headerHeight = headerRef.current?.offsetHeight ?? 72;
      // Header is considered over hero if hero spans the header line
      const isHeaderOverHero = rect.top <= headerHeight && rect.bottom >= headerHeight;
      setOnHero(isHeaderOverHero);
    };

    computeOnHero();
    window.addEventListener('scroll', computeOnHero, { passive: true });
    window.addEventListener('resize', computeOnHero);
    return () => {
      window.removeEventListener('scroll', computeOnHero);
      window.removeEventListener('resize', computeOnHero);
    };
  }, []);

  const navItems = [
    { href: '#features', label: 'Öne Çıkanlar' },
    { href: '#story', label: 'Hikayemiz' },
    { href: '#about', label: 'Hakkında' },
    { href: '#contact', label: 'İletişim' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <motion.header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ease-in-out ${
        scrolled && !onHero ? 'bg-[#fafafa]/90 backdrop-blur-md shadow-lg border-b border-gray-300' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            className={`text-2xl font-bold ${onHero ? 'text-white' : 'text-black'} transition-colors duration-500`}
            whileHover={{ scale: 1.05 }}
          >
            marka.co
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item, index) => (
              <motion.button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className={`${onHero ? 'text-white hover:text-blue-200' : 'text-black hover:text-blue-600'} transition-colors duration-300 font-medium`}
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                {item.label}
              </motion.button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.95 }}
          >
            {isOpen ? <X size={24} className={`${onHero ? 'text-white' : 'text-black'} transition-colors duration-300`} /> : <Menu size={24} className={`${onHero ? 'text-white' : 'text-black'} transition-colors duration-300`} />}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <motion.nav
          className={`md:hidden overflow-hidden ${isOpen ? 'max-h-96' : 'max-h-0'}`}
          initial={false}
          animate={{ height: isOpen ? 'auto' : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <div className="py-4 space-y-4">
            {navItems.map((item, index) => (
              <motion.button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className={`block w-full text-left ${onHero ? 'text-white hover:text-blue-200' : 'text-black hover:text-blue-600'} transition-colors duration-300 font-medium py-2`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: isOpen ? 1 : 0, x: isOpen ? 0 : -20 }}
                transition={{ delay: index * 0.1 }}
              >
                {item.label}
              </motion.button>
            ))}
          </div>
        </motion.nav>
      </div>
    </motion.header>
  );
}