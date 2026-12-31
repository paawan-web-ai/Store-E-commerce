import React, { useState } from "react";

const money = (amount) =>
  amount.toLocaleString("en-US", { style: "currency", currency: "USD" });

const Navbar = ({
  favorites = [],
  onRemoveFavorite = () => {},
  comparisons = [],
  onRemoveComparison = () => {},
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openFavorites = () => {
    setIsMenuOpen(false);
    setIsCartOpen(false);
    setIsComparisonOpen(false);
    setIsFavoritesOpen(true);
  };

  const openComparison = () => {
    setIsMenuOpen(false);
    setIsCartOpen(false);
    setIsFavoritesOpen(false);
    setIsComparisonOpen(true);
  };

  const openCart = () => {
    setIsMenuOpen(false);
    setIsFavoritesOpen(false);
    setIsComparisonOpen(false);
    setIsCartOpen(true);
  };

  const categories = [
    "Bluetooth",
    "Earphones",
    "Laptop",
    "Controller",
    "Smartphone",
  ];

  const burgerCategories = [
    "ALL CATEGOIRIES",
    "AUDIO",
    "CAMERA & DRONE",
    "CELL PHONES",
    "COMPUTERS",
    "DAILY DEALS",
    "IPAD & TABLETS",
    "PORTABLE SPEAKERS",
    "SMART HOME",
    "TV & AUDIO",
    "WEARABLE TECHNOLOGY",
  ];

  const navItems = [
    { icon: "ri-user-line", label: "Sign In" },
    { icon: "ri-bar-chart-fill", label: "Comparison" },
    { icon: "ri-heart-line", label: "Favourites" },
    { icon: "ri-shopping-cart-line", label: "My Cart" },
  ];

  return (
    <header className="w-full border-gray-200 bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-5 px-2 py-4 sm:px-6 lg:flex-nowrap lg:gap-8 2xl:max-w-350 min-[2560px]:max-w-[2400px]">
        {/* Logo */}
        <div className="shrink-0">
          <img
            className="w-28 sm:w-36 lg:w-40"
            src="/src/assets/images/Logo-2x.jpeg"
            alt="Store Logo"
          />
        </div>

        {/* Search and Categories */}
        <div className="order-3 flex w-full min-w-0 flex-col items-center gap-2 md:order-0 md:w-auto md:flex-1">
          {/* Search Bar */}
          <div className="flex w-full items-center overflow-hidden rounded-lg border border-gray-300 transition focus-within:border-teal-600 sm:max-w-xl md:max-w-4xl lg:max-w-full">
            <input
              className="min-w-0 flex-1 px-3 py-3 text-sm outline-none"
              type="search"
              placeholder="Search for products..."
            />

            <button
              className="flex h-full items-center justify-center bg-teal-600 px-5 py-3 text-white transition hover:bg-teal-700"
              aria-label="Search"
            >
              <i className="ri-search-line text-xl"></i>
            </button>
          </div>

          {/* Categories */}
          <div className="hidden flex-wrap items-center justify-center gap-2 text-xs text-gray-500 sm:flex sm:text-sm md:text-[9px] lg:text-[12px]">
            {categories.map((category, index) => (
              <React.Fragment key={category}>
                {index > 0 && <span className="text-gray-300">|</span>}
                <span className="cursor-pointer transition hover:text-teal-600">
                  {category}
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <div className="hidden items-center gap-2 rounded-lg border border-gray-200 p-4 xl:flex">
          <i className="ri-phone-line text-4xl text-teal-600"></i>

          <div className="whitespace-nowrap text-xs">
            <p className="text-gray-500 text-[15px]">Need help? Call us:</p>
            <p className="font-bold text-lg">+123-123-123-123</p>
          </div>
        </div>

        {/* Navigation Icons */}
        <div className="flex items-center gap-4 lg:gap-7">
          {navItems.map((item) => (
            <div
              key={item.label}
              onClick={
                item.label === "Favourites"
                  ? openFavorites
                  : item.label === "Comparison"
                    ? openComparison
                    : item.label === "My Cart"
                      ? openCart
                      : undefined
              }
              className="hidden cursor-pointer flex-col items-center gap-1 text-gray-700 transition hover:text-teal-600 md:flex"
            >
              <span className="relative">
                <i className={`${item.icon} text-xl sm:text-2xl`}></i>
                {item.label === "Favourites" && favorites.length > 0 && (
                  <span className="absolute -right-2 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-teal-600 px-1 text-[10px] font-bold text-white">
                    {favorites.length}
                  </span>
                )}
                {item.label === "Comparison" && comparisons.length > 0 && (
                  <span className="absolute -right-2 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-teal-600 px-1 text-[10px] font-bold text-white">
                    {comparisons.length}
                  </span>
                )}
              </span>

              <p className="hidden text-xs font-medium sm:block">
                {item.label}
              </p>
            </div>
          ))}
          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="flex items-center justify-center text-gray-800 lg:hidden"
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
          >
            <i className="ri-menu-3-line text-3xl"></i>
          </button>
        </div>
      </div>

      {/* Background Overlay */}
      {isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden"
          aria-hidden="true"
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-screen w-[85%] max-w-sm flex-col overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile navigation"
        aria-hidden={!isMenuOpen}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-5">
          <img
            src="/src/assets/images/Logo-2x.jpeg"
            alt="Store Logo"
            className="w-32"
          />

          <button
            onClick={() => setIsMenuOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200"
            aria-label="Close menu"
          >
            <i className="ri-close-line text-2xl"></i>
          </button>
        </div>

        {/* Sidebar Search */}
        <div className="border-b border-gray-200 p-5">
          <div className="flex overflow-hidden rounded-lg border border-gray-300 focus-within:border-teal-600">
            <input
              type="search"
              placeholder="Search products..."
              className="min-w-0 flex-1 px-3 py-3 text-sm outline-none"
            />

            <button
              className="bg-teal-600 px-4 text-white hover:bg-teal-700"
              aria-label="Search"
            >
              <i className="ri-search-line text-xl"></i>
            </button>
          </div>
        </div>

        {/* Categories Menu */}
        <div className="border-b border-gray-200 px-5 py-5">
          <h3 className="mb-4 text-base font-bold uppercase tracking-wide text-gray-800">
            Categories
          </h3>

          <div className="flex flex-col">
            {burgerCategories.map((category) => (
              <div
                key={category}
                className="flex cursor-pointer items-center justify-between border-b border-gray-100 py-3 text-md font-medium text-gray-700 transition hover:pl-2 hover:text-teal-600"
              >
                <span>{category}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Account / Cart / Wishlist / Compare */}
        <div className="px-5 py-5">
          <h3 className="mb-4 text-base font-bold uppercase tracking-wide text-gray-800">
            My Account
          </h3>

          <div className="flex flex-col gap-5">
            {navItems.map((item) => (
              <div
                key={item.label}
                onClick={
                  item.label === "Favourites"
                    ? openFavorites
                    : item.label === "Comparison"
                      ? openComparison
                      : item.label === "My Cart"
                        ? openCart
                        : undefined
                }
                className="flex cursor-pointer items-center gap-4 text-gray-700 transition hover:text-teal-600"
              >
                <i className={`${item.icon} text-xl`}></i>
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 z-[60] bg-black/50"
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-screen w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Shopping cart"
        aria-hidden={!isCartOpen}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-5">
          <h2 className="text-lg font-bold text-gray-800">My Cart</h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200"
            aria-label="Close cart"
          >
            <i className="ri-close-line text-2xl"></i>
          </button>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
          <i className="ri-shopping-cart-line mb-3 text-4xl text-gray-300"></i>
          <p className="text-sm text-gray-500">Your cart is currently empty.</p>
        </div>
        <div className="border-t border-gray-200 px-5 py-5">
          <button
            onClick={() => setIsCartOpen(false)}
            className="w-full rounded-lg bg-teal-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-teal-700"
          >
            Return to Shop
          </button>
        </div>
      </aside>

      {/* Comparison Sidebar */}
      {isComparisonOpen && (
        <div
          onClick={() => setIsComparisonOpen(false)}
          className="fixed inset-0 z-[60] bg-black/50"
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-screen w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
          isComparisonOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Comparison"
        aria-hidden={!isComparisonOpen}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-5">
          <h2 className="text-lg font-bold text-gray-800">Comparison</h2>
          <button
            onClick={() => setIsComparisonOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200"
            aria-label="Close comparison"
          >
            <i className="ri-close-line text-2xl"></i>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {comparisons.length === 0 ? (
            <p className="text-sm text-gray-500">
              Products you compare will appear here.
            </p>
          ) : (
            <ul className="space-y-4">
              {comparisons.map((product) => (
                <li
                  key={product.id}
                  className="flex gap-3 border-b border-gray-100 pb-4"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-20 shrink-0 rounded-lg object-contain"
                  />
                  <div className="min-w-0 flex-1">
                    {product.category && (
                      <p className="text-xs text-gray-500">
                        {product.category}
                      </p>
                    )}
                    <h3 className="line-clamp-2 text-sm font-medium text-gray-800">
                      {product.name}
                    </h3>
                    <p className="text-sm font-semibold text-gray-800">
                      {product.oldPrice != null && (
                        <del className="mr-1 font-normal text-gray-400">
                          {money(product.oldPrice)}
                        </del>
                      )}
                      {product.price != null && money(product.price)}
                      {product.maxPrice != null &&
                        ` – ${money(product.maxPrice)}`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveComparison(product)}
                    className="self-start text-gray-400 transition hover:text-red-600"
                    aria-label={`Remove ${product.name} from comparison`}
                  >
                    <i className="ri-close-line text-xl"></i>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>

      {/* Favorites Sidebar */}
      {isFavoritesOpen && (
        <div
          onClick={() => setIsFavoritesOpen(false)}
          className="fixed inset-0 z-[60] bg-black/50"
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-screen w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
          isFavoritesOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Favorites"
        aria-hidden={!isFavoritesOpen}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-5">
          <h2 className="text-lg font-bold text-gray-800">Favourites</h2>
          <button
            onClick={() => setIsFavoritesOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200"
            aria-label="Close favourites"
          >
            <i className="ri-close-line text-2xl"></i>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {favorites.length === 0 ? (
            <p className="text-sm text-gray-500">
              Your favourite products will appear here.
            </p>
          ) : (
            <ul className="space-y-4">
              {favorites.map((product) => (
                <li
                  key={product.id}
                  className="flex gap-3 border-b border-gray-100 pb-4"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-20 shrink-0 rounded-lg object-contain"
                  />
                  <div className="min-w-0 flex-1">
                    {product.category && (
                      <p className="text-xs text-gray-500">
                        {product.category}
                      </p>
                    )}
                    <h3 className="line-clamp-2 text-sm font-medium text-gray-800">
                      {product.name}
                    </h3>
                    <div
                      className="text-sm text-teal-700"
                      role="img"
                      aria-label="5 out of 5 stars"
                    >
                      ★★★★★
                    </div>
                    <p className="text-sm font-semibold text-gray-800">
                      {product.oldPrice != null && (
                        <del className="mr-1 font-normal text-gray-400">
                          {money(product.oldPrice)}
                        </del>
                      )}
                      {product.price != null && money(product.price)}
                      {product.maxPrice != null &&
                        ` – ${money(product.maxPrice)}`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveFavorite(product)}
                    className="self-start text-gray-400 transition hover:text-red-600"
                    aria-label={`Remove ${product.name} from favourites`}
                  >
                    <i className="ri-close-line text-xl"></i>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="mt-auto flex flex-col gap-3 px-5 pb-5">
          <button className="w-full rounded-lg bg-teal-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-teal-700">
            View Wishlist
          </button>
          <button className="w-full rounded-lg border border-teal-600 px-4 py-3 text-sm font-medium text-teal-600 transition hover:bg-teal-50">
            All to Cart
          </button>
        </div>
      </aside>
    </header>
  );
};

export default Navbar;
