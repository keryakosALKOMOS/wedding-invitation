"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useEffect, useState } from "react";
import heroImg from "../../public/image/hero.png";

export default function Footer() {
  const { t, isRtl } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative h-screen w-full bg-black flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-full h-full bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${heroImg.src})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
      </div>

      {/* Falling petals effect */}
      {mounted && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 bg-blush/40 rounded-full blur-[2px]"
              style={{
                left: Math.random() * 100 + "%",
                top: -20,
              }}
              animate={{
                y: ["0vh", "100vh"],
                x: [0, Math.random() * 100 - 50],
                rotate: [0, Math.random() * 360],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 10,
              }}
            />
          ))}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-20 text-center px-4 flex flex-col items-center"
      >
        <div className="w-16 h-16 mb-8 relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border border-gold/50 rounded-full"
          />
          <div className="absolute inset-2 border border-gold rounded-full flex items-center justify-center">
            <span className="font-great-vibes text-gold text-2xl">M</span>
          </div>
        </div>

        <h2 className={`text-3xl md:text-5xl text-white mb-6 uppercase tracking-[0.2em] leading-relaxed ${isRtl ? "font-cairo" : "font-cinzel"}`}>
          {t.honoredPresence}
        </h2>

        <p className={`text-3xl md:text-5xl text-gray-300 mt-8 ${isRtl ? "font-cairo font-bold" : "font-great-vibes"}`}>
          {isRtl ? "مينا و مارينا" : "Mina & Marina"}
        </p>
      </motion.div>
    </section>
  );
}
