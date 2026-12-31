import { useState } from "react";
import Navbar from "../components/HomePage/Navbar";
import Department from "../components/HomePage/Department";
import Header from "../components/HomePage/Header";
import Popular from "../components/HomePage/Popular";
import NewArrivals from "../components/HomePage/NewProducts";
import HeroBanner from "../components/HomePage/Carousel";
import Advantages from "../components/HomePage/Advantages";
import DealsSection from "../components/HomePage/Deals";
import CategoryShowcase from "../components/HomePage/RecentlyLaunched";
import PopularBrands from "../components/HomePage/Brands";
import MegaMarket from "../components/HomePage/Elementor";
import ArticleCarousel from "../components/HomePage/Articles";
import Newsletter from "../components/HomePage/YourMail";
import Footer from "../components/HomePage/Footer";

export default function HomePage() {
  const [favorites, setFavorites] = useState([]);
  const [comparisons, setComparisons] = useState([]);

  const toggleFavorite = (product) => {
    setFavorites((currentFavorites) =>
      currentFavorites.some((favorite) => favorite.id === product.id)
        ? currentFavorites.filter((favorite) => favorite.id !== product.id)
        : [...currentFavorites, product],
    );
  };

  const toggleComparison = (product) => {
    setComparisons((currentComparisons) =>
      currentComparisons.some((item) => item.id === product.id)
        ? currentComparisons.filter((item) => item.id !== product.id)
        : [...currentComparisons, product],
    );
  };

  return (
    <div>
      <Navbar
        favorites={favorites}
        onRemoveFavorite={toggleFavorite}
        comparisons={comparisons}
        onRemoveComparison={toggleComparison}
      />
      <Department />
      <Header />
      <Popular />
      <NewArrivals
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        comparisons={comparisons}
        onToggleCompare={toggleComparison}
      />
      <HeroBanner />
      <Advantages />
      <DealsSection
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        comparisons={comparisons}
        onToggleCompare={toggleComparison}
      />
      <CategoryShowcase
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        comparisons={comparisons}
        onToggleCompare={toggleComparison}
      />
      <PopularBrands />
      <MegaMarket
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        comparisons={comparisons}
        onToggleCompare={toggleComparison}
      />
      <ArticleCarousel />
      <Newsletter />
      <Footer />
    </div>
  );
}
