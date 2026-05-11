"use client";

import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="fixed top-6 right-6 z-50 flex items-center bg-white/5 backdrop-blur-md border border-white/10 rounded-full p-1 shadow-xl"
    >
      <button
        onClick={() => setLang("en")}
        className={`px-4 py-2 rounded-full font-cinzel text-sm transition-all duration-300 ${
          lang === "en" ? "bg-gold text-black" : "text-gray-300 hover:text-white"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLang("ar")}
        className={`px-4 py-2 rounded-full font-cairo text-sm transition-all duration-300 ${
          lang === "ar" ? "bg-gold text-black" : "text-gray-300 hover:text-white"
        }`}
      >
        عربي
      </button>
    </motion.div>
  );
}
