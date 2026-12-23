export function HeroSection() {
  return (
    <>
      <section className="grid grid-cols-1 min-[651px]:grid-cols-[48%_52%] bg-[#263e32] text-[#f9f5ed] min-[651px]:min-h-[540px]">
        <div className="flex items-center px-[21px] py-[43px] min-[651px]:py-[65px] min-[651px]:pr-[44px] min-[651px]:pl-[20px] min-[961px]:pl-[max(32px,calc((100vw-1160px)/2))]">
          <div>
            <p className="text-[12px] tracking-[2px] font-extrabold text-[#e3b773] m-0 mb-3 uppercase">
              HANDCRAFTED IN BENGALURU
            </p>
            <h1 className="font-serif font-normal tracking-[-1.8px] leading-[1.1] text-[50px] min-[651px]:text-[clamp(47px,5.5vw,77px)] m-0 mb-[22px]">
              Nature woven
              <br />
              into your home.
            </h1>
            <p className="text-[16px] min-[651px]:text-[18px] text-[#e0dfd3] max-w-[460px] m-0 mb-[30px]">
              Handwoven bamboo lighting, baskets and blinds that bring warmth,
              texture and a touch of nature to everyday spaces.
            </p>
            <div className="flex flex-wrap items-center gap-y-3">
              <a
                href="#collection"
                className="inline-flex items-center justify-center bg-[#e3b773] border border-[#e3b773] rounded-[3px] text-[#1f3027] font-bold px-[17px] py-[12px] min-[651px]:px-[22px] min-[651px]:py-[13px] leading-[1.4] hover:bg-[#f1cb92] transition-colors"
              >
                Explore collection
              </a>
              <a
                href="#contact"
                className="ml-3 min-[651px]:ml-[17px] border-b border-[#d4c7ac] pb-[3px] font-semibold text-[14px] hover:text-[#e3b773] hover:border-[#e3b773] transition-colors"
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>

        <div className="relative min-h-[335px] min-[651px]:min-h-[490px] overflow-hidden">
          <img
            src="/images/bamboo/tiered.webp"
            alt="Glowing three-tier handwoven bamboo pendant lamp"
            className="w-full h-full object-cover absolute inset-0 object-[center_43%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-transparent from-65% to-[#1b19146b]"
          />
          <div className="absolute bottom-[13px] right-[14px] min-[651px]:bottom-[22px] min-[651px]:right-[26px] text-white z-[1] text-[12px] min-[651px]:text-[13px]">
            Natural bamboo · Handwoven lighting
          </div>
        </div>
      </section>

      <section
        aria-label="Workshop highlights"
        className="bamboo-wrap grid grid-cols-1 min-[651px]:grid-cols-3 border-b border-[#ddd5c5] py-[18px] min-[651px]:py-[25px] gap-[12px] min-[651px]:gap-[20px]"
      >
        <div className="pb-3 min-[651px]:pb-0 border-b min-[651px]:border-b-0 border-[#ddd5c5]">
          <strong className="block font-serif font-semibold text-[21px]">
            Handwoven textures
          </strong>
          <span className="block text-[14px] text-[#696b5e]">
            Beautiful traditional craftsmanship
          </span>
        </div>
        <div className="pb-3 min-[651px]:pb-0 min-[651px]:pl-[23px] border-b min-[651px]:border-b-0 min-[651px]:border-l border-[#ddd5c5]">
          <strong className="block font-serif font-semibold text-[21px]">
            Natural materials
          </strong>
          <span className="block text-[14px] text-[#696b5e]">
            Bamboo, woven cane and wicker styles
          </span>
        </div>
        <div className="min-[651px]:pl-[23px] min-[651px]:border-l border-[#ddd5c5]">
          <strong className="block font-serif font-semibold text-[21px]">
            Direct enquiries
          </strong>
          <span className="block text-[14px] text-[#696b5e]">
            Discuss prices, sizes and availability
          </span>
        </div>
      </section>
    </>
  );
}
