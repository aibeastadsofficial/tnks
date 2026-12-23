import { CATEGORY_SHOWCASE, type ProductCategory } from "@/data/bamboo-catalogue";

interface CollectionsSectionProps {
  onSelectCategory: (category: ProductCategory) => void;
}

export function CollectionsSection({
  onSelectCategory,
}: CollectionsSectionProps) {
  return (
    <section className="bamboo-wrap py-[42px] min-[651px]:py-[52px] min-[961px]:py-[70px]">
      <div className="block min-[651px]:flex items-end justify-between gap-[25px] mb-[22px] min-[651px]:mb-[28px]">
        <div>
          <p className="text-[12px] tracking-[2px] font-extrabold text-[#8e6534] m-0 mb-3 uppercase">
            COLLECTIONS
          </p>
          <h2 className="font-serif font-normal tracking-[-1.8px] leading-[1.1] text-[clamp(35px,4vw,51px)] m-0">
            Find your natural style.
          </h2>
        </div>
        <p className="max-w-[390px] text-[#696b5e] mt-3 min-[651px]:mt-0 mb-0">
          Thoughtfully woven pieces for lighting, decorating and everyday
          living.
        </p>
      </div>

      <div className="grid grid-cols-1 min-[651px]:grid-cols-3 gap-3 min-[651px]:gap-[18px]">
        {CATEGORY_SHOWCASE.map((item) => (
          <button
            key={item.filter}
            type="button"
            onClick={() => onSelectCategory(item.filter)}
            className="group relative border-0 p-0 bg-[#b69672] h-[230px] min-[651px]:h-[280px] min-[961px]:h-[330px] text-white overflow-hidden text-left"
          >
            <img
              src={item.image}
              alt={item.alt}
              style={{ objectPosition: item.objectPosition ?? "center center" }}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-transparent from-45% to-[#151d15c9]"
            />
            <span className="absolute bottom-[23px] left-[23px] z-[1]">
              <strong className="block font-serif font-normal text-[25px] min-[651px]:text-[28px]">
                {item.title}
              </strong>
              <small className="block text-[14px] text-[#f2ebdd]">
                {item.subtitle}
              </small>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
