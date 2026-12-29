import React from "react";
import Navbar from "./components/Navbar";
import Department from "./components/Department";
import Header from "./components/Header";
import Popular from "./components/Popular";
import NewArrivals from "./components/NewProducts";
import HeroBanner from "./components/Carousel";
import Advantages from "./components/Advantages";
import DealsSection from "./components/Deals";
import CategoryShowcase from "./components/RecentlyLaunched";
import MegaMarket from "./components/Elementor";

const App = () => {
  return (
    <div>
      <Navbar />
      <Department />
      <Header />
      <Popular />
      <NewArrivals />
      <HeroBanner />
      <Advantages />
      <DealsSection />
      <CategoryShowcase />
      Popular
      <MegaMarket />
    </div>
  );
};

export default App;
