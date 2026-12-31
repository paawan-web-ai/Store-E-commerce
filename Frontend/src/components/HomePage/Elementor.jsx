import mega1 from "../../assets/images/mega1.jpeg";
import popular5 from "../../assets/images/popular5.jpeg";
import popular3 from "../../assets/images/popular3.jpeg";
import popular2 from "../../assets/images/popular2.jpeg";
import a1 from "../../assets/images/a1.jpg";
import a6 from "../../assets/images/a6.jpg";
import a5 from "../../assets/images/a5.jpg";
import a4 from "../../assets/images/a4.jpg";
import a3 from "../../assets/images/a3.jpg";

const products = [
  {
    id: "google-nest-audio",
    name: "Google Nest Audio",
    image: popular5,
    price: 99,
    rating: 3.5,
  },
  {
    id: "nest-x-yale-smart-lock",
    name: "Nest X Yale Smart Lock",
    image: popular3,
    price: 279,
    rating: 3,
  },
  {
    id: 2,
    name: "Ring Stick Up Cam Battery",
    image: popular2,
    price: 130,
    rating: 5,
    oldPrice: 159.99,
  },
  {
    id: 1,
    name: "Ring Wi-Fi Video Doorbell",
    image: a1,
    price: 2770,
    rating: 5,
  },
  {
    id: "tesla-universal-wall-connector",
    name: "Tesla – Universal Wall Connector",
    image: a6,
    price: 2770,
    rating: 5,
  },
  {
    id: 5,
    name: "iPhone 14",
    image: a5,
    price: 450,
    rating: 5,
    maxPrice: 650,
  },
  {
    id: 4,
    name: "Arlo Spotlight Camera Security",
    image: a4,
    price: 2500,
    rating: 5,
    oldPrice: 2770,
  },
  {
    id: 3,
    name: "Apple iPhone 15 Pro Max 256GB",
    image: a3,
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
function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
}) {
  return (
    <article className="group flex flex-col bg-white p-5 min-[2560px]:p-10 min-[3840px]:p-14">
      {/* Product Image */}
      <div className="relative flex h-64 items-center justify-center min-[2560px]:h-96 min-[3840px]:h-[28rem] ">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="max-h-56 max-w-full object-contain min-[2560px]:max-h-80 min-[3840px]:max-h-[24rem]"
        />

        {/* Product Actions */}
        <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center gap-2 opacity-0 transition group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100">
          {actions.map((action) => (
            <button
              key={action.name}
              type="button"
              onClick={() => {
                if (action.name === "Add to wishlist") onToggleFavorite();
                if (action.name === "Compare") onToggleCompare();
              }}
              aria-label={
                action.name === "Add to wishlist" && isFavorite
                  ? "Remove from wishlist"
                  : action.name === "Compare" && isCompared
                    ? "Remove from comparison"
                    : action.name
              }
              aria-pressed={
                action.name === "Add to wishlist"
                  ? isFavorite
                  : action.name === "Compare"
                    ? isCompared
                    : undefined
              }
              title={
                action.name === "Add to wishlist" && isFavorite
                  ? "Remove from wishlist"
                  : action.name === "Compare" && isCompared
                    ? "Remove from comparison"
                    : action.name
              }
              className={`grid h-11 w-11 place-items-center rounded-full bg-white shadow-md transition ${
                (action.name === "Add to wishlist" && isFavorite) ||
                (action.name === "Compare" && isCompared)
                  ? "text-teal-700"
                  : "hover:bg-teal-700 hover:text-white"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill={
                  action.name === "Add to wishlist" && isFavorite
                    ? "currentColor"
                    : "none"
                }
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
      <h3 className="mb-3 mt-4 text-lg font-medium leading-snug text-black min-[2560px]:mt-6 min-[2560px]:text-2xl min-[3840px]:mt-8 min-[3840px]:text-3xl">
        {product.name}
      </h3>

      <Stars rating={product.rating} />

      {/* Product Price */}
      <p className="mt-2 text-lg text-gray-600 min-[2560px]:mt-4 min-[2560px]:text-2xl min-[3840px]:mt-6 min-[3840px]:text-3xl">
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
export default function MegaMarket({
  favorites = [],
  onToggleFavorite = () => {},
  comparisons = [],
  onToggleCompare = () => {},
}) {
  return (
    <section className="mx-auto w-full max-w-[1900px] min-[3840px]:max-w-[1600px] bg-white px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 min-[2560px]:px-32 min-[3840px]:px-40">
      <h2 className="mb-12 text-center text-3xl font-semibold text-black md:text-4xl min-[1560px]:mb-16 min-[2560px]:text-6xl min-[3840px]:mb-20 min-[3840px]:text-7xl">
        XStore Elementor Electronic Mega Market
      </h2>

      <div className="grid lg:grid-cols-[1fr_30%]">
        {/* Products */}
        <div className="grid grid-cols-2 gap-px border border-gray-200 bg-gray-200 md:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favorites.some((favorite) => favorite.id === product.id)}
              onToggleFavorite={() => onToggleFavorite(product)}
              isCompared={comparisons.some((item) => item.id === product.id)}
              onToggleCompare={() => onToggleCompare(product)}
            />
          ))}
        </div>

        {/* Banner */}
        <div
          className="flex min-h-[600px] flex-col items-center justify-end rounded-r-xl bg-stone-800 bg-cover bg-center p-10 text-center text-white min-[2560px]:min-h-[900px] min-[2560px]:p-16 min-[3840px]:min-h-[1200px] min-[3840px]:p-20"
          style={{ backgroundImage: `url(${mega1})` }}
        >
          <h3 className="text-4xl font-bold min-[2560px]:text-6xl min-[3840px]:text-7xl">
            Ultra Portable
          </h3>

          <p className="mt-4 text-xl min-[2560px]:text-3xl min-[3840px]:text-4xl">
            Vibrant Colors with Rugged Fabric Design
          </p>

          <button
            type="button"
            className="mt-8 rounded-xl bg-teal-700 px-6 py-3 text-xl font-semibold transition hover:bg-teal-800 min-[2560px]:px-10 min-[2560px]:py-5 min-[2560px]:text-3xl min-[3840px]:mt-12 min-[3840px]:px-12 min-[3840px]:py-6 min-[3840px]:text-4xl"
          >
            Explore More
          </button>
        </div>
      </div>
    </section>
  );
}
