import {
  BAMBOO_CATALOGUE,
  FILTER_OPTIONS,
  type BambooProduct,
  type FilterCategory,
} from "@/data/bamboo-catalogue";

interface CatalogueSectionProps {
  activeCategory: FilterCategory;
  onFilterChange: (category: FilterCategory) => void;
  onViewProduct: (product: BambooProduct) => void;
}

export function CatalogueSection({
  activeCategory,
  onFilterChange,
  onViewProduct,
}: CatalogueSectionProps) {
  const chosenProducts =
    activeCategory === "All"
      ? BAMBOO_CATALOGUE
      : BAMBOO_CATALOGUE.filter((p) => p.type === activeCategory);

  return (
    <section
      id="collection"
      className="bamboo-wrap py-[42px] min-[651px]:py-[52px] min-[961px]:py-[70px]"
    >
      <div className="block min-[651px]:flex items-end justify-between gap-[25px] mb-[22px] min-[651px]:mb-[28px]">
        <div>
          <p className="text-[12px] tracking-[2px] font-extrabold text-[#8e6534] m-0 mb-3 uppercase">
            PRODUCT CATALOGUE
          </p>
          <h2 className="font-serif font-normal tracking-[-1.8px] leading-[1.1] text-[clamp(35px,4vw,51px)] m-0">
            Browse the collection.
          </h2>
        </div>
        <p className="max-w-[390px] text-[#696b5e] mt-3 min-[651px]:mt-0 mb-0">
          Choose a product to see its details and enquire directly on WhatsApp.
        </p>
      </div>

      <div
        id="filters"
        role="group"
        aria-label="Product category"
        className="flex flex-wrap gap-[6px] min-[651px]:gap-[9px] my-6"
      >
        {FILTER_OPTIONS.map((option) => {
          const isActive = activeCategory === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => onFilterChange(option.value)}
              className={`rounded-[40px] px-[14px] py-[8px] min-[651px]:px-[19px] min-[651px]:py-[9px] border font-bold text-[14px] transition-colors ${
                isActive
                  ? "bg-[#263e32] text-white border-[#263e32]"
                  : "bg-transparent text-[#263e32] border-[#ddd5c5] hover:bg-[#263e32] hover:text-white hover:border-[#263e32]"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div
        id="products"
        className="grid grid-cols-1 min-[341px]:grid-cols-2 min-[651px]:grid-cols-3 min-[961px]:grid-cols-4 gap-[10px] min-[651px]:gap-5"
      >
        {chosenProducts.map((product) => (
          <article
            key={product.id}
            className="bg-white border border-[#ddd5c5] flex flex-col"
          >
            <button
              type="button"
              onClick={() => onViewProduct(product)}
              aria-label={`View ${product.name}`}
              className="group p-0 border-0 block relative w-full h-[235px] min-[341px]:h-[173px] min-[651px]:h-[235px] overflow-hidden bg-[#dbc2a0]"
            >
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-250 group-hover:scale-[1.04]"
              />
            </button>

            <div className="p-3 min-[651px]:p-[18px] flex flex-col flex-1">
              <span className="text-[12px] text-[#8a6b41] tracking-[1.3px] font-bold uppercase">
                {product.reference ? "Design reference" : product.type}
              </span>
              <h3 className="font-serif text-[19px] min-[651px]:text-[22px] font-normal tracking-[-0.3px] leading-[1.3] mt-1 mb-[9px]">
                {product.name}
              </h3>
              <p className="font-bold text-[#263e32] text-[14px] min-[651px]:text-[15px] m-0 mb-[15px]">
                {product.price || "Price on enquiry"}
              </p>
              <button
                type="button"
                onClick={() => onViewProduct(product)}
                className="mt-auto px-[5px] py-2 min-[651px]:px-[10px] min-[651px]:py-[9px] border border-[#263e32] bg-transparent text-[#263e32] font-bold text-[13px] min-[651px]:text-[14px] hover:bg-[#263e32] hover:text-white transition-colors"
              >
                View details
              </button>
            </div>
          </article>
        ))}
      </div>

      <p
        id="result-count"
        aria-live="polite"
        className="text-[13px] text-[#696b5e] mt-3 mb-0"
      >
        {chosenProducts.length} designs shown
      </p>
    </section>
  );
}
