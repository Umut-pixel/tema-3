"use client";

import { useEffect, useRef, useState } from 'react';
import { initGSAP } from '@/lib/gsapClient';
import Image from 'next/image';
import ParticlesBackground from './ParticlesBackground';

interface PinPanelProps {
  id: string;
  title: string;
  items: string[];
}

/**
 * Scroll ile pin edilen panel
 * Başlık sabitlenir, içerik sırayla animasyonla girer
 */
export default function PinPanel({ id, title, items }: PinPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [view3D, setView3D] = useState(false);

  // Görsel havuzu (unsplash stock) - her karta uygun tema
  const cardImages: string[] = [
    'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=1600&auto=format&fit=crop', // brainstorming
    'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1600&auto=format&fit=crop', // team
    'https://images.unsplash.com/photo-1522071901873-411886a10004?q=80&w=1600&auto=format&fit=crop', // meeting
    'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop', // analytics
  ];

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let pinTrigger: any = null;
    let timeline: any = null;

    const setupPinPanel = async () => {
      const { gsap, ScrollTrigger } = await initGSAP();
      if (!panelRef.current) return;

      // 3D görünümde scroll animasyonlarını kurma
      if (view3D) return;
      if (!contentRef.current) return;

      // Panel'i pin et - daha kısa süre
      pinTrigger = ScrollTrigger.create({
        trigger: panelRef.current,
        start: "top top",
        end: "+=150%",
        pin: true,
        pinSpacing: true,
      });

      // İçerik animasyonları
      timeline = gsap.timeline({
        scrollTrigger: {
          trigger: panelRef.current,
          start: "top top",
          end: "+=150%",
          scrub: 1,
          invalidateOnRefresh: true,
        }
      });

      // Başlık animasyonu
      timeline.fromTo(
        panelRef.current.querySelector('.pin-title'),
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.5 }
      );

      // 🎠 REVERSE CAROUSEL ANIMATION (Öne Çıkanlar ile aynı ama ters) 🎠
      // Kartlar sağdan sola akan şekilde görünür
      
      Array.from(contentRef.current.children).forEach((el, index) => {
        // Başlangıç durumu - sağdan başla (Öne Çıkanlar'ın tersi)
        gsap.set(el, {
          opacity: 0,
          x: 300 + (index * 50), // Her kart daha sağda başlasın
          y: 0,
          scale: 0.8
        });
        
        // Sağdan sola akan animasyon (Öne Çıkanlar'ın tersi) - hızlı akış
        timeline.to(el, {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: "power3.out"
        }, index * 0.1);
        
        // Hover efekti
        el.addEventListener('mouseenter', () => {
          gsap.to(el, {
            scale: 1.05,
            y: -10,
            duration: 0.3,
            ease: "power2.out"
          });
        });
        
        el.addEventListener('mouseleave', () => {
          gsap.to(el, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out"
          });
        });
      });
      
      // Başlık animasyonu
      const titleEl = panelRef.current.querySelector('.pin-title');
      if (titleEl) {
        gsap.set(titleEl, { opacity: 0, y: -50 });
        timeline.to(titleEl, {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: "power3.out"
        }, 0);
      }
    };

    setupPinPanel();

    return () => {
      try {
        // Tüm oluşturulan trigger ve timeline'ları temizle
        if (pinTrigger) pinTrigger.kill();
        if (timeline) {
          if (timeline.scrollTrigger) timeline.scrollTrigger.kill();
          timeline.kill();
        }
        
        // Event listener'ları temizle
        Array.from(contentRef.current?.children || []).forEach(el => {
          el.removeEventListener('mouseenter', () => {});
          el.removeEventListener('mouseleave', () => {});
        });
      } catch (e) {
        // no-op: cleanup guard
      }
    };
  }, [items, view3D]);

  return (
    <section id={id} ref={panelRef} className="relative min-h-[90vh] flex items-center justify-center bg-[#0f172a] text-white">
      {/* Particles Background */}
      <ParticlesBackground particleCount={80} />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header with view toggle */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
          <h2 className="pin-title text-4xl md:text-6xl font-bold text-white">{title}</h2>
          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              onClick={() => setView3D(false)}
              className={`px-4 py-2 rounded-full text-sm border transition-colors text-white ${!view3D ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-600 hover:border-blue-400 bg-gray-800/50 hover:bg-gray-700/50'}`}
            >
              Kartlar
            </button>
            <button
              onClick={() => setView3D(true)}
              className={`px-4 py-2 rounded-full text-sm border transition-colors text-white ${view3D ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-600 hover:border-blue-400 bg-gray-800/50 hover:bg-gray-700/50'}`}
            >
              3D Görünüm
            </button>
          </div>
        </div>

        {/* Modern container: scroll-snap carousel on mobile, grid on desktop */}
        {!view3D && (
          <div ref={contentRef} className="md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto flex overflow-x-auto md:overflow-visible snap-x snap-mandatory [-webkit-overflow-scrolling:touch] gap-4 pb-4">
            {items.map((item, index) => (
              <div key={index} className="group relative min-w-[80%] sm:min-w-[60%] md:min-w-0 snap-center rounded-2xl overflow-hidden border border-gray-600 hover:border-blue-400 transition-all duration-300 bg-[#0b1222] hover:bg-[#0f172a] shadow-lg hover:shadow-xl hover:shadow-blue-500/20 opacity-0 will-change-transform">
                {/* Timeline card effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Image */}
                <div className="relative h-40 md:h-36">
                  <Image
                    src={cardImages[index % cardImages.length]}
                    alt={`Hikayemiz görseli ${index + 1}`}
                    fill
                    className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                    priority={index < 2}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-3 left-3 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 relative z-10">
                  <h3 className="text-lg font-semibold mb-1 text-white">Adım {index + 1}</h3>
                  <p className="text-gray-300 text-sm line-clamp-3">{item}</p>

                  {/* Hover reveal details */}
                  <div className="mt-3 text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    Daha fazlası için yakında detaylı zaman çizelgesi ve sorumlu ekip bilgileri burada görünecek.
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 3D placeholder */}
        {view3D && (
          <div className="h-[440px] md:h-[520px] flex items-center justify-center bg-[#0b1222] rounded-2xl border border-gray-600 text-gray-300 shadow-lg">
            <div className="text-center px-6">
              <div className="text-4xl mb-4">🚀</div>
              <p className="text-lg font-medium mb-2">3D Ağ Gösterimi</p>
              <p className="text-sm text-gray-400">Burada react-three-fiber ile 3D ağ gösterimi olacak. Düğümler kartlar, hatlar ilişkiler olacak.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
