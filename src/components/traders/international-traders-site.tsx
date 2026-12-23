"use client";

import React, { useState } from "react";
import type { ServicePillar } from "@/data/traders-data";
import { Navbar } from "./navbar";
import { HeroSection } from "./hero-section";
import { ServicesSection } from "./services-section";
import { GlobalNetworkSection } from "./global-network-section";
import { AboutTrustSection } from "./about-trust-section";
import { ProcessSection } from "./process-section";
import { ContactQuoteSection } from "./contact-quote-section";
import { Footer } from "./footer";
import { FloatingWhatsapp } from "./floating-whatsapp";

export function InternationalTradersSite() {
  const [activePillarId, setActivePillarId] = useState<ServicePillar["id"]>("export");

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection
          activePillarId={activePillarId}
          onSelectPillar={setActivePillarId}
        />
        <ServicesSection
          activePillarId={activePillarId}
          onSelectPillar={setActivePillarId}
        />
        <GlobalNetworkSection />
        <AboutTrustSection />
        <ProcessSection />
        <ContactQuoteSection />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </div>
  );
}
