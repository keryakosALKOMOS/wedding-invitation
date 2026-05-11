"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

const images = [
  "/image/hero.png",
  "/image/hero.png",
  "/image/hero.png",
  "/image/hero.png",
  "/image/hero.png",
  "/image/hero.png",
];

export default function Gallery() {
  const { t, isRtl } = useLanguage();

  return (
    <section className="relative py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className={`text-3xl md:text-5xl text-gold mb-4 ${isRtl ? "font-cairo" : "font-cinzel"}`}>{t.capturingMoments}</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto mb-4" />
          <p className={`text-2xl text-gray-400 ${isRtl ? "font-cairo font-bold" : "font-great-vibes"}`}>{t.glimpseForever}</p>
        </motion.div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.2 }}
              className="relative overflow-hidden rounded-2xl group cursor-pointer break-inside-avoid"
            >
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src={src}
                  alt={`Gallery Image ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center backdrop-blur-sm">
                    <span className="text-gold font-cinzel text-xl">+</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
