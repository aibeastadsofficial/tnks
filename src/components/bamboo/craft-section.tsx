export function CraftSection() {
  return (
    <section
      id="craft"
      className="bg-[#e8e3d6] py-[42px] min-[651px]:py-[52px] min-[961px]:py-[70px]"
    >
      <div className="bamboo-wrap grid grid-cols-1 min-[651px]:grid-cols-2 gap-[25px] min-[651px]:gap-[33px] min-[961px]:gap-[65px] items-center">
        <div className="h-[280px] min-[651px]:h-[430px] overflow-hidden bg-[#d5cbb7]">
          <img
            src="/images/bamboo/workshop.webp"
            alt="Rows of woven bamboo lamp shades ready for finishing"
            className="w-full h-full object-cover object-[50%_60%]"
          />
        </div>

        <div>
          <p className="text-[12px] tracking-[2px] font-extrabold text-[#8e6534] m-0 mb-3 uppercase">
            OUR CRAFT
          </p>
          <h2 className="font-serif font-normal tracking-[-1.8px] leading-[1.1] text-[clamp(35px,4vw,51px)] m-0 mb-[18px]">
            Woven with care.
            <br />
            Made for living.
          </h2>
          <p className="text-[#696b5e] mb-4">
            At Ravi Bamboo, explore bamboo lamps, baskets, blinds and other
            woven items. Our collection celebrates the natural character of
            bamboo and the artistry of woven patterns.
          </p>
          <p className="text-[#696b5e] mb-4">
            Visit Sri Lakshmivenkateshwara Bamboo Works in V.V. Puram,
            Bengaluru, or contact us to discuss your requirements, including
            quantities and sizes.
          </p>
          <a
            href="#contact"
            className="mt-[14px] inline-flex items-center justify-center bg-[#263e32] border border-[#263e32] rounded-[3px] text-white font-bold px-[22px] py-[13px] leading-[1.4] hover:bg-[#395b47] transition-colors"
          >
            Discuss your requirements
          </a>
        </div>
      </div>
    </section>
  );
}
