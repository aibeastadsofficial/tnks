interface FeaturedLampSectionProps {
  onViewButterfly: () => void;
}

export function FeaturedLampSection({
  onViewButterfly,
}: FeaturedLampSectionProps) {
  return (
    <section className="bg-[#1f3027] text-[#f9f5ed] grid grid-cols-1 min-[651px]:grid-cols-[48%_52%] items-stretch">
      <div className="overflow-hidden min-h-[300px] min-[651px]:min-h-[420px] relative">
        <img
          src="/images/bamboo/butterfly.webp"
          alt="Illuminated bamboo butterfly pendant lamp"
          className="w-full h-full object-cover absolute inset-0 object-[50%_60%]"
        />
      </div>

      <div className="px-[20px] py-[36px] min-[651px]:px-[24px] min-[651px]:py-[42px] min-[961px]:pt-[58px] min-[961px]:pb-[50px] min-[961px]:pl-[54px] min-[961px]:pr-[max(32px,calc((100vw-1160px)/2))]">
        <p className="text-[12px] tracking-[2px] font-extrabold text-[#e3b773] m-0 mb-3 uppercase">
          FEATURED DESIGN
        </p>
        <h2 className="font-serif font-normal tracking-[-1.8px] leading-[1.1] text-[clamp(40px,4.5vw,58px)] m-0 mb-4">
          Bamboo
          <br />
          Butterfly Lamp
        </h2>
        <p className="text-[#e0d8c6] m-0">
          A classic hanging lamp with an open woven silhouette, designed to
          create a soft, warm glow.
        </p>

        <div className="grid grid-cols-[1fr_1fr_1.25fr] gap-3 border-y border-[#657663] py-5 my-[25px]">
          <div>
            <span className="block text-[13px] text-[#e0d8c6]">Height</span>
            <strong className="block font-serif font-normal text-[21px] min-[651px]:text-[24px] text-[#e3b773]">
              10 inches
            </strong>
          </div>
          <div>
            <span className="block text-[13px] text-[#e0d8c6]">Diameter</span>
            <strong className="block font-serif font-normal text-[21px] min-[651px]:text-[24px] text-[#e3b773]">
              22 inches
            </strong>
          </div>
          <div>
            <span className="block text-[13px] text-[#e0d8c6]">
              Advertised price
            </span>
            <strong className="block font-serif font-normal text-[21px] min-[651px]:text-[24px] text-[#e3b773]">
              ₹850
            </strong>
          </div>
        </div>

        <button
          type="button"
          onClick={onViewButterfly}
          className="inline-flex items-center justify-center bg-[#e3b773] border border-[#e3b773] rounded-[3px] text-[#1f3027] font-bold px-[17px] py-[12px] min-[651px]:px-[22px] min-[651px]:py-[13px] leading-[1.4] hover:bg-[#f1cb92] transition-colors"
        >
          View lamp details
        </button>

        <p className="text-[13px] text-[#c5c2b2] mt-3 mb-0">
          Please confirm availability and current price before ordering.
        </p>
      </div>
    </section>
  );
}
