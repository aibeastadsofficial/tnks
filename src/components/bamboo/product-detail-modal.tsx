"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { buildWhatsAppUrl, type BambooProduct } from "@/data/bamboo-catalogue";

interface ProductDetailModalProps {
  product: BambooProduct | null;
  onClose: () => void;
  onAddToEnquiry: (product: BambooProduct) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToEnquiry,
}: ProductDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const whatsappText = `Hello Ravi Bamboo, I would like to enquire about ${product.name}. Please confirm price, size and availability.`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-[15px] bg-[#16241bd4] backdrop-blur-[2px]"
    >
      <div className="relative w-[850px] max-w-full max-h-[92vh] overflow-y-auto bg-[#fffdf8] text-[#2a3028] rounded-[6px] shadow-[0_20px_80px_rgba(0,0,0,0.4)]">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-[13px] top-[11px] z-[1] grid place-items-center w-[42px] h-[42px] rounded-full bg-white text-[#2a3028] border-0 shadow-sm hover:bg-[#f9f5ed] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 min-[651px]:grid-cols-2">
          <div className="h-[250px] min-[651px]:h-auto min-[651px]:min-h-[380px] min-[651px]:max-h-[560px] bg-[#dbc2a0]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-[23px] min-[651px]:py-[40px] min-[651px]:px-[28px] flex flex-col justify-center">
            <p className="text-[12px] tracking-[2px] font-extrabold text-[#8e6534] m-0 mb-3 uppercase">
              {product.reference
                ? "DESIGN REFERENCE"
                : product.type.toUpperCase()}
            </p>
            <h2
              id="detail-modal-title"
              className="font-serif font-normal tracking-[-1.2px] leading-[1.1] text-[29px] min-[651px]:text-[37px] m-0 mb-4"
            >
              {product.name}
            </h2>
            <p className="text-[23px] font-bold text-[#886034] m-0 mb-4">
              {product.price || "Price on enquiry"}
            </p>
            <p className="text-[#2a3028] m-0 mb-6">{product.desc}</p>

            <div className="space-y-2">
              <a
                href={buildWhatsAppUrl(whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center bg-[#263e32] border border-[#263e32] rounded-[3px] text-white font-bold px-[22px] py-[13px] leading-[1.4] hover:bg-[#395b47] transition-colors"
              >
                Enquire on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => onAddToEnquiry(product)}
                className="w-full inline-flex items-center justify-center bg-[#e3b773] border border-[#e3b773] rounded-[3px] text-[#1f3027] font-bold px-[22px] py-[13px] leading-[1.4] hover:bg-[#f1cb92] transition-colors"
              >
                Add details to enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
