"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Image from "next/image";
import ParticlesBackground from "./ParticlesBackground";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Item = { id: string; title: string; text: string; img?: string; alt?: string };

const ITEMS: Item[] = [
  {
    id: "c1",
    title: "Hızlı Prototip",
    text: "Bir haftada çalışan demo.",
    img: "/Resimler/img1.jpeg",
    alt: "Veri merkezinde çalışan ekip"
  },
  {
    id: "c2",
    title: "Gerçek Zamanlı",
    text: "Anlık veri akışı ve senkronizasyon.",
    img: "/Resimler/img2.jpeg",
    alt: "Pazarlama stratejisi ekranı"
  },
  {
    id: "c3",
    title: "Ölçeklenebilir",
    text: "Büyüyen altyapı ile uyumlu.",
    img: "/Resimler/img3.jpeg",
    alt: "Toplantı ve performans raporu"
  },
  {
    id: "c4",
    title: "Güvenli",
    text: "Endüstri standartlarında güvenlik.",
    img: "/Resimler/img4.jpeg",
    alt: "Sunucu odası koridoru"
  },
];

/**
 * ScrollDownCarousel
 * - Dikey scroll ilerledikçe yatay bir kart şeridi sahneye gelir
 * - Track, scrollYProgress -> x translate ile kontrol edilir
 * - Kartlar görünür oldukça "hiç yoktan" (scale/opacity) belirir
 */
export default function ScrollDownCarousel() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const [reduced, setReduced] = useState(false);
  
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  // GSAP animation for title and subtitle
  useEffect(() => {
    if (reduced) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    });

    // Set initial state
    gsap.set([titleRef.current, subtitleRef.current], {
      y: 100,
      opacity: 0
    });

    // Animate title and subtitle
    tl.to([titleRef.current, subtitleRef.current], {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: "power3.out",
      stagger: 0.2
    });

    return () => {
      tl.kill();
    };
  }, [reduced]);

  // Pinned sahne: bölüm yüksekliği uzun, içinde sticky viewport
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });

  // Slow enter, then hold until last card exits completely
  // 0-0.4: slow entrance to center
  // 0.4-0.8: hold in center (cards visible)
  // 0.8-1: slow exit (last card goes away)
  const x = useTransform(
    scrollYProgress,
    [0, 0.4, 0.8, 1],
    reduced ? ["60%", "0%", "0%", "-30%"] : ["120%", "0%", "0%", "-60%"]
  );

  return (
    // 200vh: sticky sahnenin kilitli kalacağı alan
    <section ref={sectionRef} className="relative h-[220vh] bg-[#e5e5e5]">
      {/* Particles Background */}
      <ParticlesBackground particleCount={60} />
      
      {/* Sticky viewport (kilitli) */}
      <div className="sticky top-16 h-[70vh] sm:h-[75vh] relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="mb-6 text-center pt-2">
            <h2 ref={titleRef} className="text-4xl sm:text-5xl font-extrabold text-gray-900 font-ubuntu tracking-tight">Öne Çıkanlar</h2>
            <p ref={subtitleRef} className="text-gray-700 mt-2">Aşağı kaydırdıkça sahne sağdan sola akarken kartlar belirir.</p>
          </div>

          <div className="relative h-[calc(100%-64px)]">

            {/* Track: yatay akan şerit */}
            <motion.div style={{ x }} className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 flex gap-4 sm:gap-6 will-change-transform">
              {ITEMS.map((it, idx) => (
                <AppearCard key={it.id} index={idx} title={it.title} text={it.text} img={it.img} alt={it.alt} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AppearCard({ index, title, text, img, alt }: { index: number; title: string; text: string; img?: string; alt?: string }) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(cardRef, { margin: "-10% 0% -10% 0%", amount: 0.3, once: true });
  const [open, setOpen] = React.useState(false);

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 26, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: index * 0.03 }}
      className="group relative w-[280px] sm:w-[320px] h-[320px] sm:h-[360px] rounded-3xl border border-gray-200 bg-white/90 text-gray-900 p-6 shadow-2xl focus-within:ring-2 focus-within:ring-blue-400 backdrop-blur-sm"
    >
      {/* RGB gradient ring on hover */}
      <div className="pointer-events-none absolute -inset-[2px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[conic-gradient(from_0deg,theme(colors.blue.500),theme(colors.purple.500),theme(colors.emerald.400),theme(colors.blue.500))] blur-[2px]" />
      <div className="relative z-10 h-full flex flex-col">
        {/* Picture Holder */}
        <div className="w-full h-32 sm:h-36 mb-5 rounded-2xl overflow-hidden border border-gray-200 shadow-lg backdrop-blur-sm bg-gray-50">
          {img ? (
            <Image src={img} alt={alt || title} fill className="object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500/30 via-purple-500/20 to-emerald-500/30">
              <div className="text-gray-400 text-3xl">📸</div>
            </div>
          )}
        </div>
        
        <div className="flex-1 flex flex-col">
          <div className="text-xs uppercase tracking-wider text-gray-600 font-medium">Card {index + 1}</div>
          <h3 className="mt-3 text-xl sm:text-2xl font-bold text-gray-900">{title}</h3>
          <p className="mt-4 text-gray-700 text-sm sm:text-base leading-relaxed line-clamp-3 flex-1">{text}</p>
          <button
            onClick={() => setOpen(true)}
            className="mt-6 inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 hover:from-blue-500/20 hover:to-purple-500/20 border border-gray-300 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 font-medium"
            aria-haspopup="dialog"
            aria-expanded={open}
          >
            Daha Fazla
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>

      {open && (
        <div role="dialog" aria-modal="true" className="absolute inset-0 z-20">
          <div className="absolute inset-0 rounded-2xl bg-black/60" onClick={() => setOpen(false)} />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-3 rounded-xl bg-white border border-gray-200 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-lg font-semibold text-gray-900">{title}</h4>
                <p className="mt-2 text-sm text-gray-700">{text} — Bu alana ek açıklamalar, bağlantılar veya CTA ekleyebilirsin.</p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Kapat" className="px-2 py-1 rounded-md hover:bg-gray-100 text-gray-600">✕</button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.article>
  );
}


