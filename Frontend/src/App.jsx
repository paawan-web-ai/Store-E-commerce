import React, { useState } from "react";
import Navbar from "./components/HomePage/Navbar";
import Department from "./components/HomePage/Department";
import Header from "./components/HomePage/Header";
import Popular from "./components/HomePage/Popular";
import NewArrivals from "./components/HomePage/NewProducts";
import HeroBanner from "./components/HomePage/Carousel";
import Advantages from "./components/HomePage/Advantages";
import DealsSection from "./components/HomePage/Deals";
import CategoryShowcase from "./components/HomePage/RecentlyLaunched";
import PopularBrands from "./components/HomePage/Brands";
import MegaMarket from "./components/HomePage/Elementor";
import ArticleCarousel from "./components/HomePage/Articles";
import Newsletter from "./components/HomePage/YourMail";
import Footer from "./components/HomePage/Footer";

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
