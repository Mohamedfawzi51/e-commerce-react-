import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import Collections from "../pages/Collections";
import NotFound from "../pages/NotFound";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductDetails from "../pages/ProductDetails";
import Editorial from "../pages/Editorial";
import OurStory from "../pages/OurStory";
import Cart from "../pages/Cart";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product-details/:id" element={<ProductDetails />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/editorial" element={<Editorial />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
