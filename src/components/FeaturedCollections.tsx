import type { Product } from "../types/Product";
import ProductCard from "./ProductCard";

const products: Product[] = [
  {
    id: 1,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3WI9xR_2HL0tCixCwipLFxJSVRJSUJnn2L648aoleUaggTriNUMBp2xQaICsvtCDgNgYtk8CYs-DnBNtVrzdSKU1QaCUZu1R3jF6IjlArxLsod-BdTiYDB1QXb7SeBGt-Mis26XkGeZl-4EAT2dpicPsfz9WvI6wyasoHvBCLHZAjE2ElDHqhkYnhs49LTDWDEDdy5qEfcz9qrEIlIlPfKjoNilZRy45IiCCei12Z-0HDeX8elmqCy-rpkOFkNHFIbot5awa9uNw",
    title: "Arc Sandal",
    description: "Italian leather, 100mm heel.",
    price: 620,
  },
  {
    id: 2,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWBjZ3UXM2vKzQvVxdolNaST5e8Zkqa-lwF-AG-BoB4YI1cdpzHIp1qmt_hNBxUlARfQbp2PAETgTgKCSASBN4ww2dueBXjomz4c9luYMZ4NWuR6UCUaQTio6WcdY1KkxHAH6n2m0gcaRnZXBsldMqUsD8ub-Ql5CS9_KBx1C2Ipv2dThanyE0dKNI0y5Itqum8mWF_4MxYLlRo_xBRUh_vTY3cwLIItZBJ21voQpWh_qhh0RZKSL3HXgpbsir6AcWabcg4z4UUqQ",
    title: "Horizon Chrono",
    description: "Brushed steel, sapphire crystal.",
    price: 2450,
  },
  {
    id: 3,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDanFlhlRk2eZ0IHV8P_GXo541285KYxeMu-7mhlsqS5PGKj3-q0ptqGrKI00Df3KgJQyoa4KgjJjUqr9n5qRS9CffYwXzTFXHDFekd8Dqm8UyWAh0XqU2xM-hd2bZ1GL_VjGQrC8XuLngIndBJEsSdRVd9O1pRJdSv_nzWAnmBiTcE63kAy6e5PSvfp338r60ASYJhiui4kLoLfD1L37j8Lu_c0Nj3N0kydT3yS7o-rbeBVj52plo-CUJKbt8tzuu-FmqgEY13lgc",
    title: "Draft Trouser",
    description: "High-twist wool crepe, charcoal.",
    price: 420,
  },
  {
    id: 4,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuANQH1rkRUtVZ0-yHPSh0Rv6REOFhWVJzRmbuOroxVHgo1OsbtLWGA9qvGRqDiIZOd6XaaXYX2-zRLaBNuPrXxnYa_4OQABFWXfymiJhZX3iyrusBg-eeM21cTcwyqgZfnjGSK47FFu2745pCqsyGEyozAujKA_fwj9crwHek5Gjw2XG3s0efaEMYfvjmQtOeOcGC1zVECA1urZJoSjReD-6_dySr6vh_HsTc9vIlvAA5eTdUUOPxlSYIDAezG3PMx8aGHneX69opU",
    title: "Lunar Amber",
    description: "Notes of cedar, salt, and musk.",
    price: 200,
  },
];

const FeaturedCollections = () => {
  return (
    <section className="bg-surface-container-low py-32 px-8 md:px-12">
      <div className="max-w-[1920px] mx-auto">
        <div className="text-center mb-24">
          <span className="font-label text-[10px] uppercase tracking-[0.4em] text-on-surface-variant mb-4 block">
            Curation No. 04
          </span>

          <h2 className="font-headline text-5xl font-bold tracking-tight">
            The Sculptural Edit
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.title} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;
