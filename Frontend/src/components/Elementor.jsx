import React from "react";

const products = [
  {
    name: "Google Nest Audio",
    image: "/products/nest-audio.jpg",
    price: 99,
    rating: 3.5,
  },
  {
    name: "Nest X Yale Smart Lock",
    image: "/products/yale-lock.jpg",
    price: 279,
    rating: 3,
  },
  {
    name: "Ring Stick Up Cam Battery",
    image: "/products/stick-up-cam.jpg",
    price: 130,
    rating: 5,
    oldPrice: 159.99,
  },
  {
    name: "Ring Wi-Fi Video Doorbell",
    image: "/products/nest.jpg",
    price: 2770,
    rating: 5,
  },
  {
    name: "Tesla – Universal Wall Connector",
    image: "/products/headphones.jpg",
    price: 2770,
    rating: 5,
  },
  {
    name: "iPhone 14",
    image: "/products/iphone-14.jpg",
    price: 450,
    rating: 5,
    maxPrice: 650,
  },
  {
    name: "Arlo Spotlight Camera Security",
    image: "/products/doorbell.jpg",
    price: 2500,
    rating: 5,
    oldPrice: 2770,
  },
  {
    name: "Apple iPhone 15 Pro Max 256GB",
    image: "/products/macbook-top.jpg",
    price: 1345,
    rating: 5,
    maxPrice: 1945,
  },
];

const actions = [
  {
    name: "Add to wishlist",
    icon: "M12 20s-8-4.9-8-10.6A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.4C20 15.1 12 20 12 20Z",
  },
  {
    name: "Compare",
    icon: "M20 11a8 8 0 0 0-14.5-4M5 3v4h4M4 13a8 8 0 0 0 14.5 4M19 21v-4h-4",
  },
  {
    name: "Quick view",
    icon: "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  },
];

const money = (price) =>
  price.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });

// Star Rating Component
function Stars({ rating }) {
  return (
    <div
      className="relative w-max text-lg leading-none text-gray-200 "
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      ★★★★★
      <div
        className="absolute inset-y-0 left-0 overflow-hidden whitespace-nowrap text-teal-700"
        style={{ width: `${rating * 20}%` }}
      >
        ★★★★★
      </div>
    </div>
  );
}

// Product Card Component
function ProductCard({ product }) {
  return (
    <article className="group flex flex-col bg-white p-5">
      {/* Product Image */}
      <div className="relative flex h-64 items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="max-h-56 max-w-full object-contain"
        />

        {/* Product Actions */}
        <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center gap-2 opacity-0 transition group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100">
          {actions.map((action) => (
            <button
              key={action.name}
              type="button"
              aria-label={action.name}
              title={action.name}
              className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-md transition hover:bg-teal-700 hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d={action.icon} />
              </svg>
            </button>
          ))}
        </div>
      </div>

      {/* Product Details */}
      <h3 className="mb-3 mt-4 text-lg font-medium leading-snug text-black">
        {product.name}
      </h3>

      <Stars rating={product.rating} />

      {/* Product Price */}
      <p className="mt-2 text-lg text-gray-600">
        {product.oldPrice && (
          <del className="mr-2">{money(product.oldPrice)}</del>
        )}

        <span className={product.oldPrice ? "text-black" : ""}>
          {money(product.price)}
        </span>

        {product.maxPrice && ` – ${money(product.maxPrice)}`}
      </p>
    </article>
  );
}

// Main Component
export default function MegaMarket() {
  return (
    <section className="bg-white px-20 ">
      <h2 className="mb-12 text-center text-3xl font-semibold text-black md:text-4xl">
        XStore Elementor Electronic Mega Market
      </h2>

      <div className="grid lg:grid-cols-[1fr_30%]">
        {/* Products */}
        <div className="grid grid-cols-2 gap-px border border-gray-200 bg-gray-200 md:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>

        {/* Banner */}
        <div
          className="flex min-h-[600px] flex-col items-center justify-end rounded-r-xl bg-stone-800 bg-cover bg-center p-10 text-center text-white"
          style={{
            backgroundImage: "url('/banners/portable.jpg')",
          }}
        >
          <h3 className="text-4xl font-bold">Ultra Portable</h3>

          <p className="mt-4 text-xl">
            Vibrant Colors with Rugged Fabric Design
          </p>

          <button
            type="button"
            className="mt-8 rounded-xl bg-teal-700 px-6 py-3 text-xl font-semibold transition hover:bg-teal-800"
          >
            Explore More
          </button>
        </div>
      </div>
    </section>
  );
}
