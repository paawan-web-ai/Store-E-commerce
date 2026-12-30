import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Department from "./components/Department";
import Header from "./components/Header";
import Popular from "./components/Popular";
import NewArrivals from "./components/NewProducts";
import HeroBanner from "./components/Carousel";
import Advantages from "./components/Advantages";
import DealsSection from "./components/Deals";
import CategoryShowcase from "./components/RecentlyLaunched";
import PopularBrands from "./components/Brands";
import MegaMarket from "./components/Elementor";
import ArticleCarousel from "./components/Articles";
import Newsletter from "./components/YourMail";
import Footer from "./components/Footer";

const App = () => {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (product) => {
    setFavorites((currentFavorites) =>
      currentFavorites.some((favorite) => favorite.id === product.id)
        ? currentFavorites.filter((favorite) => favorite.id !== product.id)
        : [...currentFavorites, product],
    );
  };

  return (
    <div>
      <Navbar favorites={favorites} onRemoveFavorite={toggleFavorite} />
      <Department />
      <Header />
      <Popular />
      <NewArrivals favorites={favorites} onToggleFavorite={toggleFavorite} />
      <HeroBanner />
      <Advantages />
      <DealsSection />
      <CategoryShowcase />
      <PopularBrands />
      <MegaMarket />
      <ArticleCarousel />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default App;
