"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [showNames, setShowNames] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { t, isRtl } = useLanguage();

  useEffect(() => {
    setMounted(true);
    const timer1 = setTimeout(() => setShowNames(true), 3000);
    const timer2 = setTimeout(() => onComplete(), 6000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    >
      {mounted && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-gold rounded-full opacity-30"
              style={{
                width: Math.random() * 4 + 1 + "px",
                height: Math.random() * 4 + 1 + "px",
                left: Math.random() * 100 + "%",
                top: Math.random() * 100 + "%",
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showNames ? 0 : 1 }}
        transition={{ duration: 1 }}
        className={`text-xl md:text-3xl text-gold-light tracking-widest text-center ${isRtl ? "font-cairo" : "font-cinzel"}`}
      >
        {t.loaderText.split("").map((char, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, filter: "blur(5px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
          >
            {char}
          </motion.span>
        ))}
      </motion.div>

      {showNames && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute flex flex-col items-center"
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className={`text-4xl md:text-7xl text-white drop-shadow-2xl flex items-center gap-4 ${isRtl ? "font-cairo font-bold" : "font-great-vibes"}`}
          >
            <span>{isRtl ? "مينا" : "Mina"}</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1], color: ["#fff", "#FEC5E5", "#fff"] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-blush text-3xl md:text-5xl"
            >
              ❤️
            </motion.span>
            <span>{isRtl ? "مارينا" : "Marina"}</span>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
