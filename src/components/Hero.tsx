"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import heroImg from "../../public/image/hero.png";

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 300]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);
  const { t, isRtl } = useLanguage();

  useEffect(() => {
    setMounted(true);
    // Current year wedding date: 17th of May
    const targetDate = new Date(new Date().getFullYear(), 4, 17, 18, 0, 0).getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeLabels = [
    { key: "days", label: t.days },
    { key: "hours", label: t.hours },
    { key: "minutes", label: t.minutes },
    { key: "seconds", label: t.seconds },
  ];

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <motion.div style={{ y: y1 }} className="absolute inset-0 w-full h-full">
        <Image
          src={heroImg}
          alt="Mina and Marina"
          fill
          className="object-cover object-center opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/90 mix-blend-overlay" />
        <div className="absolute inset-0 bg-black/30" />
      </motion.div>

      {/* Floating Particles */}
      {mounted && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-gold-light opacity-40 blur-[1px]"
              style={{
                width: Math.random() * 6 + 2 + "px",
                height: Math.random() * 6 + 2 + "px",
                left: Math.random() * 100 + "%",
                top: Math.random() * 100 + "%",
              }}
              animate={{
                y: [0, -40, 0],
                x: [0, Math.random() * 20 - 10, 0],
                opacity: [0.2, 0.7, 0.2],
              }}
              transition={{
                duration: Math.random() * 5 + 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      <motion.div
        style={{ y: y2, opacity }}
        className="relative z-10 flex flex-col items-center text-center px-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="mb-6 border border-gold/30 rounded-full px-6 py-2 backdrop-blur-md bg-white/5"
        >
          <span className={`text-gold-light tracking-[0.3em] text-sm uppercase ${isRtl ? "font-cairo" : "font-cinzel"}`}>
            {t.saveTheDate}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
          className={`text-6xl md:text-8xl lg:text-9xl text-white drop-shadow-2xl mb-4 ${isRtl ? "font-cairo font-bold" : "font-great-vibes"}`}
        >
          {isRtl ? "مينا و مارينا" : "Mina & Marina"}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="font-cinzel text-xl md:text-2xl text-gray-200 tracking-widest mb-12"
        >
          17 . 05 . {new Date().getFullYear()}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
          className="flex gap-4 md:gap-8 glass-card px-8 py-6"
        >
          {timeLabels.map(({ key, label }) => (
            <div key={key} className="flex flex-col items-center">
              <span className="text-3xl md:text-5xl font-cinzel text-gold mb-1 w-12 md:w-20 text-center">
                {String(timeLeft[key as keyof typeof timeLeft]).padStart(2, "0")}
              </span>
              <span className={`text-xs md:text-sm text-gray-400 uppercase tracking-wider ${isRtl ? "font-cairo" : "font-inter"}`}>
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Fog Overlay */}
      <motion.div
        className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-10"
      />
    </section>
  );
}
