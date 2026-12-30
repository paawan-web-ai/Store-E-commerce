import React, { useState } from "react";
import popular1 from "../../assets/images/popular1.jpeg";
import popular2 from "../../assets/images/popular2.jpeg";
import popular3 from "../../assets/images/popular3.jpeg";
import popular4 from "../../assets/images/popular4.jpeg";
import popular5 from "../../assets/images/popular5.jpeg";
import popular6 from "../../assets/images/popular6.jpeg";

const products = [
  { id: 1, name: "Audio", product: "2 products", image: popular1 },
  { id: 2, name: "Smart Watch", product: "3 products", image: popular2 },
  { id: 3, name: "Gaming Console", product: "4 products", image: popular3 },
  { id: 4, name: "Bluetooth Speaker", product: "3 products", image: popular4 },
  { id: 5, name: "Bluetooth Speaker", product: "4 products", image: popular5 },
  { id: 6, name: "Bluetooth Speaker", product: "2 products", image: popular6 },
];

const Popular = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const visibleProducts = 4;
  const maxIndex = Math.max(0, products.length - visibleProducts);

  const handleSlide = (direction) => {
    if (isAnimating || maxIndex === 0) return;

    setIsAnimating(true);

    setTimeout(() => {
      setCurrentIndex((prev) => {
        if (direction === "next") {
          return prev >= maxIndex ? 0 : prev + 1;
        }
        return prev <= 0 ? maxIndex : prev - 1;
      });

      setIsAnimating(false);
    }, 250);
  };

  return (
    <section className="mx-auto w-full px-4 py-12 sm:px-5 sm:py-16 lg:px-6 lg:py-20 2xl:max-w-400 2xl:px-4 min-[2560px]:max-w-[2400px]">
      <h2 className="mb-8 text-2xl font-bold text-center sm:mb-10 sm:text-3xl">
        Popular Categories
      </h2>

      <div className="relative overflow-hidden px-8 sm:px-12 md:px-16 lg:px-20">
        {/* Product Slider */}
        <div
          className={`grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-4 transition-all duration-300 ease-in-out ${
            isAnimating
              ? "translate-x-[-30px] opacity-0"
              : "translate-x-0 opacity-100"
          }`}
        >
          {products
            .slice(currentIndex, currentIndex + visibleProducts)
            .map((product) => (
              <div key={product.id} className="cursor-pointer min-w-0">
                {/* Product Image */}
                <div className="overflow-hidden rounded bg-gray-100 w-full">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-32 w-full object-contain transition-transform duration-500 hover:scale-110 sm:h-40 md:h-44 lg:h-52"
                  />
                </div>

                <h3 className="mt-3 text-sm font-semibold text-center sm:text-base">
                  {product.name}
                </h3>

                <p className="text-xs text-gray-500 text-center sm:text-sm">
                  {product.product}
                </p>
              </div>
            ))}
        </div>

        {/* Left Arrow - On Image */}
        <button
          onClick={() => handleSlide("prev")}
          className="absolute left-1 top-[40%] z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white text-gray-800 shadow-md transition-all duration-300 hover:bg-black hover:text-white sm:left-2 sm:h-9 sm:w-9 md:left-5 lg:left-15 lg:h-10 lg:w-10"
          aria-label="Previous products"
        >
          <i className="ri-arrow-left-line text-lg sm:text-xl"></i>
        </button>

        {/* Right Arrow - On Image */}
        <button
          onClick={() => handleSlide("next")}
          className="absolute right-1 top-[40%] z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gray-300 bg-white text-gray-800 shadow-md transition-all duration-300 hover:bg-black hover:text-white sm:right-2 sm:h-9 sm:w-9 md:right-5 lg:right-15 lg:h-10 lg:w-10"
          aria-label="Next products"
        >
          <i className="ri-arrow-right-line text-lg sm:text-xl"></i>
        </button>
      </div>
    </section>
  );
};

export default Popular;
