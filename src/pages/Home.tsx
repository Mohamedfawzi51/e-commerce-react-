import FeaturedCollections from "../components/FeaturedCollections";
import Hero from "../components/Hero";
import NewArrivals from "../components/NewArrivals";
import EditorialQuote from "../components/EditorialQuote";

const home = () => {
  return (
    <div className="pt-20">
      {/*  Hero Section  */}
      <Hero />
      {/*  New Arrivals Section (Asymmetric Grid)  */}
      <NewArrivals />
      {/* Featured Collections (Tonal Shift)  */}
      <FeaturedCollections />
      {/*  Editorial Quote  */}
      <EditorialQuote />
    </div>
  );
};

export default home;
