"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronUp } from "lucide-react";

const galleryItems = [
  {
    id: "landscape",
    type: "image",
    title: "Doğal Peyzaj",
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop",
    alt: "Yeşil tepeler ve gökyüzü manzarası",
    span: "col-span-1 row-span-1"
  },
  {
    id: "modern-office",
    type: "image", 
    title: "Modern Ofis",
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
    alt: "Modern ofis tasarımı ve çalışma alanı",
    span: "col-span-1 row-span-2"
  },
  {
    id: "minimalist-office",
    type: "image",
    title: "Minimalist Ofis", 
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=800&auto=format&fit=crop",
    alt: "Minimalist ofis tasarımı",
    span: "col-span-1 row-span-1"
  },
  {
    id: "Modern",
    type: "text",
    title: "MODERN",
    description: "Modernliğin getirdiği doğal dayanıklılık ile üretilen; sade, güçlü ve fonksiyonel tasarım.",
    bgColor: "bg-white",
    textColor: "text-gray-900",
    span: "col-span-1 row-span-1"
  },
  {
    id: "collaborative-office",
    type: "image",
    title: "İşbirliği Ofisi",
    src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=800&auto=format&fit=crop", 
    alt: "İşbirliği odaklı ofis alanı",
    span: "col-span-1 row-span-1"
  },
  {
    id: "executive-office",
    type: "image",
    title: "Yönetici Ofisi",
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=800&auto=format&fit=crop",
    alt: "Yönetici ofisi ve şehir manzarası", 
    span: "col-span-2 row-span-1"
  },
  {
    id: "marvena",
    type: "text",
    title: "MARVENA", 
    description: "Zamansız mermer dokusu ve modern çizgilerin buluştuğu sofistike yüzey serisi.",
    bgColor: "bg-white",
    textColor: "text-gray-900",
    span: "col-span-1 row-span-1"
  },
  {
    id: "workspace",
    type: "image",
    title: "Çalışma Alanı",
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
    alt: "Modern çalışma alanı tasarımı",
    span: "col-span-1 row-span-1"
  },
  {
    id: "office-design",
    type: "image", 
    title: "Ofis Tasarımı",
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=800&auto=format&fit=crop",
    alt: "Profesyonel ofis tasarımı",
    span: "col-span-1 row-span-1"
  }
  ,
  {
    id: "creative-space",
    type: "image",
    title: "Yaratıcı Alan",
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
    alt: "Yaratıcı çalışma alanı",
    span: "col-span-1 row-span-1"
  }
];

export default function ProductGallery() {
  return (
    <section className="py-16 bg-[#e5e5e5] relative">
      {/* Scroll to top button */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronUp className="w-6 h-6 text-gray-600" />
      </motion.button>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2 
            className="text-5xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Ürün Koleksiyonumuz
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-700"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            marka.co'nun showroomunu inceleyin!
          </motion.p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-4 grid-rows-4 gap-6 h-[800px]">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              className={`${item.span} group cursor-pointer`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              {item.type === "image" ? (
                <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src={item.src || ""}
                    alt={item.alt || ""}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                  </div>
                </div>
              ) : (
                <div className={`w-full h-full rounded-2xl ${item.bgColor} p-8 flex flex-col justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                  <h3 className={`text-3xl font-bold ${item.textColor} mb-4`}>
                    {item.title}
                  </h3>
                  <p className={`text-lg ${item.textColor} opacity-80 leading-relaxed`}>
                    {item.description}
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
