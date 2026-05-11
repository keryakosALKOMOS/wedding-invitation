"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import heroImg from "../../public/image/hero.png";

export default function Timeline() {
  const { t, isRtl } = useLanguage();

  const timelineData = [
    {
      date: t.timelineBeginning,
      title: t.timelineBeginning,
      description: t.timelineBeginningDesc,
      image: heroImg,
    },
    {
      date: t.timelineJourney,
      title: t.timelineJourney,
      description: t.timelineJourneyDesc,
      image: heroImg,
    },
    {
      date: t.timelinePromise,
      title: t.timelinePromise,
      description: t.timelinePromiseDesc,
      image: heroImg,
    },
  ];

  return (
    <section className="relative py-32 bg-black overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className={`text-3xl md:text-5xl text-gold mb-4 ${isRtl ? "font-cairo" : "font-cinzel"}`}>{t.loveStory}</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto" />
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-4 md:left-1/2 top-0 w-[2px] bg-gradient-to-b from-gold/20 via-gold to-gold/20 -translate-x-1/2"
          />

          <div className="space-y-24">
            {timelineData.map((item, index) => (
              <div
                key={index}
                className={`flex flex-col md:flex-row items-center justify-between ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className={`w-full md:w-5/12 pl-12 md:pl-0 ${
                    index % 2 === 0 ? "md:text-left" : "md:text-right"
                  }`}
                >
                  <span className={`text-3xl text-gold-light mb-2 block ${isRtl ? "font-cairo font-bold" : "font-great-vibes"}`}>
                    {item.date}
                  </span>
                  <h3 className={`text-2xl text-white mb-4 ${isRtl ? "font-cairo" : "font-cinzel"}`}>{item.title}</h3>
                  <p className={`text-gray-400 leading-relaxed ${isRtl ? "font-cairo" : "font-inter"}`}>{item.description}</p>
                </motion.div>

                {/* Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-gold -translate-x-1/2 shadow-[0_0_15px_#D4AF37]"
                />

                {/* Image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="w-full md:w-5/12 mt-8 md:mt-0 pl-12 md:pl-0"
                >
                  <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden group">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover object-center group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-700" />
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
