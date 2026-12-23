"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Copy } from "lucide-react";
import {
  BAMBOO_CATALOGUE,
  SHOP_INFO,
  buildWhatsAppUrl,
} from "@/data/bamboo-catalogue";

interface ContactSectionProps {
  selectedProduct: string;
  onProductChange: (value: string) => void;
  focusNameSignal: number;
}

export function ContactSection({
  selectedProduct,
  onProductChange,
  focusNameSignal,
}: ContactSectionProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [message, setMessage] = useState("");
  const [lastEnquiryText, setLastEnquiryText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (focusNameSignal > 0) {
      nameInputRef.current?.focus({ preventScroll: true });
    }
  }, [focusNameSignal]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = [
      "Hello Ravi Bamboo, I would like to enquire about an order.",
      `Name: ${name.trim()}`,
      `Product: ${selectedProduct}`,
      `Quantity: ${quantity}`,
      `Requirements: ${message.trim() || "None specified"}`,
      "Please confirm price, availability and delivery.",
    ].join("\n");

    setLastEnquiryText(text);
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  };

  const handleCopyMessage = async () => {
    if (!lastEnquiryText) return;
    try {
      await navigator.clipboard.writeText(lastEnquiryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      className="bamboo-wrap py-[42px] min-[651px]:py-[52px] min-[961px]:py-[70px] grid grid-cols-1 min-[651px]:grid-cols-2 gap-[25px] min-[651px]:gap-[33px] min-[961px]:gap-[65px]"
    >
      <div>
        <p className="text-[12px] tracking-[2px] font-extrabold text-[#8e6534] m-0 mb-3 uppercase">
          VISIT OR CONTACT US
        </p>
        <h2 className="font-serif font-normal tracking-[-1.8px] leading-[1.1] text-[37px] min-[651px]:text-[clamp(35px,4vw,51px)] m-0 mb-[18px]">
          Let’s find something
          <br />
          beautiful for your home.
        </h2>

        <div className="border-t border-[#ddd5c5] py-[22px]">
          <h3 className="font-serif font-semibold text-[19px] leading-[1.3] m-0 mb-2">
            {SHOP_INFO.workshopName}
          </h3>
          <p className="m-0 mb-2 text-[#696b5e]">
            {SHOP_INFO.addressLines[0]}
            <br />
            {SHOP_INFO.addressLines[1]}
          </p>
          <a
            href={SHOP_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-fit font-semibold underline underline-offset-4 text-[#263e32] hover:text-[#92642c] transition-colors"
          >
            Get directions
          </a>
        </div>

        <div className="border-t border-[#ddd5c5] py-[22px]">
          <h3 className="font-serif font-semibold text-[19px] leading-[1.3] m-0 mb-2">
            Call / WhatsApp
          </h3>
          <div className="space-y-1">
            {SHOP_INFO.phones.map((phone) => (
              <a
                key={phone.display}
                href={phone.href}
                className="block w-fit font-semibold hover:text-[#92642c] transition-colors"
              >
                {phone.label}: {phone.display}
              </a>
            ))}
          </div>
        </div>
      </div>

      <form
        id="enquiry"
        onSubmit={handleSubmit}
        className="bg-white p-[22px] min-[651px]:p-[32px] border border-[#ddd5c5]"
      >
        <h3 className="font-serif font-normal text-[30px] leading-[1.3] m-0 mb-3">
          Send a product enquiry
        </h3>
        <p className="text-[#696b5e] m-0 mb-5">
          Share the product and quantity you’re interested in.
        </p>

        <label
          htmlFor="name"
          className="block text-[14px] font-bold mt-[14px] mb-[6px]"
        >
          Your name
        </label>
        <input
          ref={nameInputRef}
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Enter your name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="block w-full border border-[#bfb8aa] bg-[#fffdf9] p-[11px] text-[#2a3028] rounded-[3px]"
        />

        <label
          htmlFor="product"
          className="block text-[14px] font-bold mt-[14px] mb-[6px]"
        >
          Product
        </label>
        <select
          id="product"
          name="product"
          required
          value={selectedProduct}
          onChange={(e) => onProductChange(e.target.value)}
          className="block w-full border border-[#bfb8aa] bg-[#fffdf9] p-[11px] text-[#2a3028] rounded-[3px]"
        >
          <option value="">Choose a product</option>
          {BAMBOO_CATALOGUE.map((item) => (
            <option key={item.id} value={item.name}>
              {item.name}
            </option>
          ))}
          <option value="Other / custom requirement">
            Other / custom requirement
          </option>
        </select>

        <label
          htmlFor="quantity"
          className="block text-[14px] font-bold mt-[14px] mb-[6px]"
        >
          Quantity
        </label>
        <input
          id="quantity"
          name="quantity"
          type="number"
          min={1}
          step={1}
          required
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="block w-full border border-[#bfb8aa] bg-[#fffdf9] p-[11px] text-[#2a3028] rounded-[3px]"
        />

        <label
          htmlFor="message"
          className="block text-[14px] font-bold mt-[14px] mb-[6px]"
        >
          Size or other requirements (optional)
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          placeholder="Tell us what you need"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="block w-full border border-[#bfb8aa] bg-[#fffdf9] p-[11px] text-[#2a3028] rounded-[3px]"
        />

        <button
          type="submit"
          className="mt-[22px] w-full inline-flex items-center justify-center bg-[#263e32] border border-[#263e32] rounded-[3px] text-white font-bold px-[22px] py-[13px] leading-[1.4] hover:bg-[#395b47] transition-colors"
        >
          Continue to WhatsApp
        </button>

        <p className="text-[13px] text-[#696b5e] mt-3 mb-0">
          Review and send the message in WhatsApp. Prices and delivery are
          confirmed by the shop.
        </p>

        {lastEnquiryText && (
          <div className="mt-4 pt-3 border-t border-[#eee6d8] flex items-center justify-between gap-3 text-[13px]">
            <span className="text-[#263e32] font-semibold">
              WhatsApp message prepared.
            </span>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex items-center gap-1.5 text-[#8e6534] font-semibold hover:underline"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy message
                </>
              )}
            </button>
          </div>
        )}
      </form>
    </section>
  );
}
