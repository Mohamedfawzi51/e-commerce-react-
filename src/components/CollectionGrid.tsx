import type { CollectionItem } from "../types/Product";
import CollectionCard from "./CollectionCard";

const collections: CollectionItem[] = [
  {
    id: 1,
    title: "The Linen Tunic",
    subtitle: "Sand / Organic Linen",
    price: 320,
    featured: true,
    image: "image-url-1",
  },
  {
    id: 2,
    title: "Archival Sandal",
    subtitle: "Tan / Calfskin",
    price: 450,
    image: "image-url-2",
  },
  {
    id: 3,
    title: "Wide-Leg Silk Trouser",
    subtitle: "Ivory / Mulberry Silk",
    price: 580,
    image: "image-url-3",
  },
  {
    id: 4,
    title: "Minimalist Sun Hat",
    subtitle: "Straw / Hand-Woven",
    price: 190,
    offset: true,
    image: "image-url-4",
  },
  {
    id: 5,
    title: "The Fluid Wrap",
    subtitle: "Sage / Silk Chiffon",
    price: 280,
    image: "image-url-5",
  },
  {
    id: 6,
    title: "Sculptural Ceramic Vase",
    subtitle: "Bone / Matte Finish",
    price: 420,
    image: "image-url-6",
  },
];

const CollectionGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
      {collections.map((item) => (
        <CollectionCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default CollectionGrid;
