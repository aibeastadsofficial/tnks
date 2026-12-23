"use client";

import { useState } from "react";
import {
  BAMBOO_CATALOGUE,
  type BambooProduct,
  type FilterCategory,
  type ProductCategory,
} from "@/data/bamboo-catalogue";
import { SiteHeader } from "./site-header";
import { HeroSection } from "./hero-section";
import { CollectionsSection } from "./collections-section";
import { FeaturedLampSection } from "./featured-lamp-section";
import { CatalogueSection } from "./catalogue-section";
import { CraftSection } from "./craft-section";
import { ContactSection } from "./contact-section";
import { SiteFooter } from "./site-footer";
import { FloatingWhatsApp } from "./floating-whatsapp";
import { ProductDetailModal } from "./product-detail-modal";

export function RaviBambooSite() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [modalProduct, setModalProduct] = useState<BambooProduct | null>(null);
  const [enquiryProduct, setEnquiryProduct] = useState<string>("");
  const [focusNameSignal, setFocusNameSignal] = useState<number>(0);

  const handleSelectShowcaseCategory = (category: ProductCategory) => {
    setActiveCategory(category);
    document
      .getElementById("collection")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const handleViewButterfly = () => {
    const butterfly =
      BAMBOO_CATALOGUE.find((item) => item.id === "butterfly") ?? null;
    setModalProduct(butterfly);
  };

  const handleAddToEnquiry = (product: BambooProduct) => {
    setEnquiryProduct(product.name);
    setModalProduct(null);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    setFocusNameSignal((n) => n + 1);
  };

  return (
    <>
      <SiteHeader />

      <main id="home">
        <HeroSection />
        <CollectionsSection onSelectCategory={handleSelectShowcaseCategory} />
        <FeaturedLampSection onViewButterfly={handleViewButterfly} />
        <CatalogueSection
          activeCategory={activeCategory}
          onFilterChange={setActiveCategory}
          onViewProduct={setModalProduct}
        />
        <CraftSection />
        <ContactSection
          selectedProduct={enquiryProduct}
          onProductChange={setEnquiryProduct}
          focusNameSignal={focusNameSignal}
        />
      </main>

      <SiteFooter />
      <FloatingWhatsApp />

      <ProductDetailModal
        product={modalProduct}
        onClose={() => setModalProduct(null)}
        onAddToEnquiry={handleAddToEnquiry}
      />
    </>
  );
}
