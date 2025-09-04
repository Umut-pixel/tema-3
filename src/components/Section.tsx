"use client";

import { ReactNode } from 'react';
import Reveal from './Reveal';

interface SectionProps {
  id?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  background?: 'white' | 'gray' | 'dark';
}

/**
 * Reusable section component with reveal animations
 * Consistent spacing and typography
 */
export default function Section({ 
  id, 
  title, 
  subtitle, 
  children, 
  className = "",
  background = 'white'
}: SectionProps) {
  const backgroundClasses = {
    white: 'bg-[#e5e5e5] text-gray-900',
    gray: 'bg-gray-100 text-gray-900',
    dark: 'bg-[#e5e5e5] text-gray-900'
  };

  return (
    <section 
      id={id} 
      className={`py-20 ${backgroundClasses[background]} ${className}`}
    >
      <div className="container mx-auto px-6">
        {(title || subtitle) && (
          <div className="text-center mb-16">
            {title && (
              <Reveal y={30}>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  {title}
                </h2>
              </Reveal>
            )}
            {subtitle && (
              <Reveal y={30} delay={0.1}>
                <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                  {subtitle}
                </p>
              </Reveal>
            )}
          </div>
        )}
        
        <div className="relative">
          {children}
        </div>
      </div>
    </section>
  );
}
