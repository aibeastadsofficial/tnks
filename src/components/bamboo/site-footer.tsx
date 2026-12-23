import { SHOP_INFO } from "@/data/bamboo-catalogue";
import { BrandMark } from "./brand-mark";

export function SiteFooter() {
  return (
    <footer className="bg-[#263e32] text-[#f9f5ed] py-[38px]">
      <div className="bamboo-wrap flex flex-col min-[651px]:flex-row justify-between gap-5 pb-[26px] min-[651px]:pb-0">
        <div>
          <BrandMark variant="footer" />
          <p className="text-[14px] mt-3 mb-0 text-[#dddaca]">
            {SHOP_INFO.workshopName} · Bengaluru
          </p>
        </div>

        <div className="flex gap-6 items-center flex-wrap text-[14px]">
          <a
            href="#collection"
            className="hover:text-[#e3b773] transition-colors"
          >
            Collection
          </a>
          <a
            href="#contact"
            className="hover:text-[#e3b773] transition-colors"
          >
            Contact
          </a>
          <a
            href={SHOP_INFO.phones[0].href}
            className="hover:text-[#e3b773] transition-colors"
          >
            {SHOP_INFO.phones[0].display}
          </a>
        </div>
      </div>
    </footer>
  );
}
