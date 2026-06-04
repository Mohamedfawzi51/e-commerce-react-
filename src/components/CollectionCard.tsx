import type { CollectionItem } from "../types/Product";

type Props = {
  item: CollectionItem;
};

const CollectionCard = ({ item }: Props) => {
  return (
    <div
      className={`group cursor-pointer ${
        item.featured ? "lg:col-span-2" : ""
      } ${item.offset ? "lg:mt-[-4rem]" : ""}`}
    >
      <div
        className={`overflow-hidden bg-surface-container-low mb-6 rounded-lg ${
          item.featured
            ? "aspect-[16/9]"
            : item.title.includes("Hat")
              ? "aspect-square"
              : "aspect-[4/5]"
        }`}
      >
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-headline text-2xl font-bold mb-1">
            {item.title}
          </h3>

          <p className="font-label text-[10px] tracking-[0.15em] uppercase text-on-surface-variant">
            {item.subtitle}
          </p>
        </div>

        <span className="font-body text-lg">${item.price}</span>
      </div>
    </div>
  );
};

export default CollectionCard;
