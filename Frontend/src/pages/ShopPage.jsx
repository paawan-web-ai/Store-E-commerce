import React from "react";
import Navbar from "../components/HomePage/Navbar";
import Department from "../components/HomePage/Department";
import Breadcrumb from "../components/ShopCart/BreadCrumb";
import KeyboardBanner from "../components/ShopCart/Keyboard";
import CategoryList from "../components/ShopCart/Category";

export const ShopPage = () => {
  return (
    <div>
      <Navbar />
      <Department />
      <Breadcrumb />
      <KeyboardBanner />
      <CategoryList />
    </div>
  );
};
