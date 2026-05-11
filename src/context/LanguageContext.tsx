"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "ar";

interface Translations {
  loaderText: string;
  saveTheDate: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  weddingDetails: string;
  joinUs: string;
  ceremony: string;
  reception: string;
  churchName: string;
  hallName: string;
  viewMap: string;
  quotePart1: string;
  quotePart2: string;
  loveStory: string;
  capturingMoments: string;
  glimpseForever: string;
  honoredPresence: string;
  timelineBeginning: string;
  timelineJourney: string;
  timelinePromise: string;
  timelineBeginningDesc: string;
  timelineJourneyDesc: string;
  timelinePromiseDesc: string;
}

const translations: Record<Language, Translations> = {
  en: {
    loaderText: "A New Forever Begins...",
    saveTheDate: "Save The Date",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    weddingDetails: "Wedding Details",
    joinUs: "Join us on our special day",
    ceremony: "The Ceremony",
    reception: "The Reception",
    churchName: "Church of the Virgin Mary, Tahta",
    hallName: "Nile Resort Hall",
    viewMap: "View Map",
    quotePart1: "Two souls, one promise,",
    quotePart2: "one forever.",
    loveStory: "Our Love Story",
    capturingMoments: "Capturing Moments",
    glimpseForever: "A glimpse into our forever",
    honoredPresence: "We would be honored by your presence",
    timelineBeginning: "First Met",
    timelineJourney: "Falling in Love",
    timelinePromise: "She Said Yes",
    timelineBeginningDesc: "Our eyes met, and we knew something special was beginning.",
    timelineJourneyDesc: "Every moment together became a memory we would cherish forever.",
    timelinePromiseDesc: "A magical moment that sealed our promise for a lifetime.",
  },
  ar: {
    loaderText: "بداية للأبد...",
    saveTheDate: "احفظ التاريخ",
    days: "أيام",
    hours: "ساعات",
    minutes: "دقائق",
    seconds: "ثواني",
    weddingDetails: "تفاصيل الزفاف",
    joinUs: "شاركونا يومنا المميز",
    ceremony: "مراسم الإكليل",
    reception: "حفل الزفاف",
    churchName: "كنيسة السيدة العذراء مريم بطهطا",
    hallName: "قاعة منتجع النيل",
    viewMap: "عرض الخريطة",
    quotePart1: "روحان، وعد واحد،",
    quotePart2: "للأبد.",
    loveStory: "قصة حبنا",
    capturingMoments: "لحظات لا تُنسى",
    glimpseForever: "لمحة من أبديتنا",
    honoredPresence: "نتشرف بحضوركم",
    timelineBeginning: "اللقاء الأول",
    timelineJourney: "الوقوع في الحب",
    timelinePromise: "قالت نعم",
    timelineBeginningDesc: "تلاقت أعيننا، وعلمنا أن شيئًا مميزًا قد بدأ.",
    timelineJourneyDesc: "كل لحظة معًا أصبحت ذكرى سنعتز بها إلى الأبد.",
    timelinePromiseDesc: "لحظة ساحرة ختمت وعدنا ببعضنا لمدى الحياة.",
  }
};

interface LanguageContextProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("ar");

  useEffect(() => {
    const savedLang = localStorage.getItem("wedding-lang") as Language;
    if (savedLang === "en" || savedLang === "ar") {
      setLang(savedLang);
    }
  }, []);

  const handleSetLang = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem("wedding-lang", newLang);
  };

  const value = {
    lang,
    setLang: handleSetLang,
    t: translations[lang],
    isRtl: lang === "ar"
  };

  return (
    <LanguageContext.Provider value={value}>
      <div dir={value.isRtl ? "rtl" : "ltr"} className={value.isRtl ? "font-cairo" : ""}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
