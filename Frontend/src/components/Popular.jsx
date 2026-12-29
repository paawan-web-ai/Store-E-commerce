import React, { useState } from "react";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "$120",
    image: "/images/product1.jpg",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "$90",
    image: "/images/product2.jpg",
  },
  {
    id: 3,
    name: "Gaming Console",
    price: "$250",
    image: "/images/product3.jpg",
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: "$70",
    image: "/images/product4.jpg",
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    price: "$70",
    image: "/images/product4.jpg",
  },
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
    <section className="px-5 py-20">
      <h2 className="mb-10 text-3xl font-bold text-center">
        New Arrival Products
      </h2>

      <div className="relative overflow-hidden">
        {/* Product Slider */}
        <div
          className={`grid grid-cols-2 gap-5 transition-all duration-300 ease-in-out md:grid-cols-4 ${
            isAnimating
              ? "translate-x-[-30px] opacity-0"
              : "translate-x-0 opacity-100"
          }`}
        >
          {products
            .slice(currentIndex, currentIndex + visibleProducts)
            .map((product) => (
              <div key={product.id} className="cursor-pointer">
                <div className="overflow-hidden rounded-xl bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-52 w-full object-contain transition-transform duration-500 hover:scale-110"
                  />
                </div>

                <h3 className="mt-3 font-semibold">{product.name}</h3>

                <p className="text-gray-500">{product.price}</p>
              </div>
            ))}
        </div>

        {/* Left Arrow */}
        <button
          onClick={() => handleSlide("prev")}
          className="absolute left-2 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gray-400 bg-white/90 text-gray-800 shadow-md transition-all duration-300 hover:bg-black hover:text-white"
          aria-label="Previous products"
        >
          <i className="ri-arrow-left-line text-2xl"></i>
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => handleSlide("next")}
          className="absolute right-2 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gray-400 bg-white/90 text-gray-800 shadow-md transition-all duration-300 hover:bg-black hover:text-white"
          aria-label="Next products"
        >
          <i className="ri-arrow-right-line text-2xl"></i>
        </button>
      </div>
    </section>
  );
};

export default Popular;
