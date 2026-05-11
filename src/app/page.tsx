"use client";

import { useState } from "react";
import Loader from "@/components/Loader";
import Hero from "@/components/Hero";
import Timeline from "@/components/Timeline";
import Details from "@/components/Details";
import Gallery from "@/components/Gallery";
import Quote from "@/components/Quote";
import Footer from "@/components/Footer";
import AudioPlayer from "@/components/AudioPlayer";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { LanguageProvider } from "@/context/LanguageContext";
import { AnimatePresence } from "framer-motion";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <LanguageProvider>
      <main className="bg-black min-h-screen text-white selection:bg-gold/30">
        <AnimatePresence>
          {loading && <Loader onComplete={() => setLoading(false)} />}
        </AnimatePresence>

        {!loading && (
          <>
            <LanguageSwitcher />
            <AudioPlayer />
            <Hero />
            <Timeline />
            <Quote />
            <Details />
            <Gallery />
            <Footer />
          </>
        )}
      </main>
    </LanguageProvider>
  );
}
