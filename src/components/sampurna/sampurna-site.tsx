"use client";

import { useState } from "react";
import {
  SERVICES_LIST,
  type DesignMode,
  type Language,
} from "@/data/sampurna-data";
import { SiteHeader } from "./site-header";
import { HeroSection } from "./hero-section";
import { ServicesSection } from "./services-section";
import { MediaShowcaseSection } from "./media-showcase-section";
import { ProcessSection } from "./process-section";
import { AreasAndFaqSection } from "./areas-and-faq-section";
import { BookingSection } from "./booking-section";
import { SiteFooter } from "./site-footer";
import { FloatingActions } from "./floating-actions";

export function SampurnaSite() {
  const [lang, setLang] = useState<Language>("en");
  const [designMode, setDesignMode] = useState<DesignMode>("fusion");
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES_LIST[0].title.en
  );
  const [selectedArea, setSelectedArea] = useState<string>("Mansoorabad");

  const handleLanguageChange = (nextLang: Language) => {
    const currentServiceItem = SERVICES_LIST.find(
      (s) => s.title.en === selectedService || s.title.te === selectedService
    );
    setLang(nextLang);
    if (currentServiceItem) {
      setSelectedService(currentServiceItem.title[nextLang]);
    }
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToContact();
  };

  const handleSelectArea = (areaName: string) => {
    setSelectedArea(areaName);
    scrollToContact();
  };

  return (
    <div
      lang={lang}
      data-design-mode={designMode}
      className="sampurna-root"
    >
      <SiteHeader
        lang={lang}
        onLanguageChange={handleLanguageChange}
        designMode={designMode}
        onDesignModeChange={setDesignMode}
        sfxEnabled={sfxEnabled}
        onSfxToggle={() => setSfxEnabled((prev) => !prev)}
      />

      <main>
        <HeroSection
          lang={lang}
          designMode={designMode}
          onDesignModeChange={setDesignMode}
          sfxEnabled={sfxEnabled}
        />
        <ServicesSection
          lang={lang}
          onSelectService={handleSelectService}
          sfxEnabled={sfxEnabled}
        />
        <MediaShowcaseSection lang={lang} sfxEnabled={sfxEnabled} />
        <ProcessSection
          lang={lang}
          onStartBooking={scrollToContact}
          sfxEnabled={sfxEnabled}
        />
        <AreasAndFaqSection
          lang={lang}
          selectedArea={selectedArea}
          onSelectArea={handleSelectArea}
          sfxEnabled={sfxEnabled}
        />
        <BookingSection
          lang={lang}
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          selectedArea={selectedArea}
          onAreaChange={setSelectedArea}
          sfxEnabled={sfxEnabled}
        />
      </main>

      <SiteFooter lang={lang} />
      <FloatingActions lang={lang} />
    </div>
  );
}
