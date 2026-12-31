import deal2 from "../../assets/images/deal2.jpg";
import r1 from "../../assets/images/recently launched/r1.jpeg";
import r2 from "../../assets/images/recently launched/r2.jpg";
import r3 from "../../assets/images/recently launched/r3.jpg";
import r4 from "../../assets/images/recently launched/r4.jpg";
import r6 from "../../assets/images/recently launched/r6.jpg";
import r7 from "../../assets/images/recently launched/r7.jpg";
import r8 from "../../assets/images/recently launched/r8.jpg";
import r9 from "../../assets/images/recently launched/r9.jpg";
const products = [
  { id: "homepod", name: "HomePod", image: r2, price: 299, rating: 5 },
  {
    id: "jbl-go-2",
    name: "JBL Go 2",
    image: r3,
    price: 38.48,
    rating: 5,
  },
  {
    id: "ns-apmwh2",
    name: "NS-APMWH2",
    image: r4,
    price: 120,
    rating: 5,
  },
  {
    id: "fujifilm-instax-link-wide",
    name: "Fujifilm INSTAX LINK WIDE",
    image: deal2,
    price: 130,
    oldPrice: 149.7,
    rating: 5,
  },
  {
    id: "crosoft-xbox-elite",
    name: "Crosoft Xbox Elite",
    image: r6,
    price: null,
    rating: 4,
  },
  {
    id: "ipad-10th-generation",
    name: "iPad (10th generation)",
    image: r7,
    price: 29.9,
    rating: 3,
  },
  {
    id: "google-nest-mini",
    name: "Google Nest Mini",
    image: r8,
    price: 42,
    rating: 5,
  },
  {
    id: "google-nest-audio",
    name: "Google Nest Audio",
    image: r9,
    price: 99,
    rating: 3.5,
  },
];

const categories = [
  "Audio",
  "Camera & Drone",
  "Cell Phones",
  "Computers",
  "Daily Deals",
  "iPad & Tablets",
  "Portable Speakers",
  "Smart Home",
  "TV & Audio",
  "Wearable Technology",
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

// Icon Component
function Icon({ icon, fill = "none", className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={icon} />
    </svg>
  );
}

// Rating Component
function Stars({ rating }) {
  return (
    <div
      className="relative w-max text-lg leading-none text-gray-200"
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

// Product Actions
function ProductActions({
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
}) {
  return (
    <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center gap-2 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100">
      {actions.map((action) => (
        <button
          key={action.name}
          type="button"
          onClick={() => {
            if (action.name === "Add to wishlist") onToggleFavorite();
            if (action.name === "Compare") onToggleCompare();
          }}
          title={
            action.name === "Add to wishlist" && isFavorite
              ? "Remove from wishlist"
              : action.name === "Compare" && isCompared
                ? "Remove from comparison"
                : action.name
          }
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
          className={`grid h-10 w-10 place-items-center rounded-full bg-white shadow-md transition ${
            (action.name === "Add to wishlist" && isFavorite) ||
            (action.name === "Compare" && isCompared)
              ? "text-teal-700"
              : "hover:bg-teal-700 hover:text-white"
          }`}
        >
          <Icon
            icon={action.icon}
            fill={
              action.name === "Add to wishlist" && isFavorite
                ? "currentColor"
                : "none"
            }
          />
        </button>
      ))}
    </div>
  );
}

// Product Card
function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
}) {
  return (
    <article className="group flex flex-col bg-white p-5">
      <div className="relative flex min-h-60 flex-1 items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="max-h-56 max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />

        <ProductActions
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
          isCompared={isCompared}
          onToggleCompare={onToggleCompare}
        />
      </div>

      <h3 className="mb-2 mt-6 text-lg font-medium text-black">
        {product.name}
      </h3>

      <Stars rating={product.rating} />

      <p className="mt-1 min-h-7 text-lg text-gray-600">
        {product.oldPrice && (
          <del className="mr-2">${product.oldPrice.toFixed(2)}</del>
        )}

        {product.price !== null && (
          <span className={product.oldPrice ? "text-black" : ""}>
            ${product.price.toFixed(2)}
          </span>
        )}
      </p>
    </article>
  );
}

// Category Sidebar
function CategorySidebar() {
  return (
    <aside className="border-b lg:border-b-0 lg:border-r ">
      <div
        className="flex min-h-[458px] flex-col items-center bg-neutral-950 bg-cover bg-bottom px-4 pt-12 text-center text-white"
        style={{ backgroundImage: `url(${r1})` }}
      >
        <h2 className="text-4xl font-bold">Virtual Reality</h2>

        <p className="mt-4 text-xl">Gear VR(R) Immersive Viewing Goggles</p>

        <button
          type="button"
          className="mt-8 rounded-xl bg-teal-700 px-6 py-3 text-xl font-semibold transition hover:bg-teal-800"
        >
          Shop Now
        </button>
      </div>

      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 p-10">
        {categories.map((category) => (
          <li key={category}>
            <a
              href="#"
              className="flex items-center gap-1 text-lg hover:text-teal-700"
            >
              <Icon icon="m9 5 7 7-7 7" className="h-4 w-4 shrink-0" />

              {category}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

// Main Component
export default function CategoryShowcase({
  favorites = [],
  onToggleFavorite = () => {},
  comparisons = [],
  onToggleCompare = () => {},
}) {
  return (
    <section className="mb-20 bg-neutmb-20 bg-neutral-100 px-3 py-6 sm:px-5 sm:py-8 md:px-8 lg:px-10 xl:px-14 2xl:px-16 min-[1560px]:mx-auto min-[1560px]:max-w-[1920px] min-[2560px]:px-12ral-100 px-2 py-10 min-[2560px]:mx-auto min-[1560px]:max-w-[1920px] mx-auto ">
      <div className="mb-6 text-center">
        <h1 className="text-4xl font-bold">Recently Launched</h1>
      </div>

      <div className="grid overflow-hidden rounded-xl border bg-white lg:grid-cols-[30%_1fr]">
        <CategorySidebar />

        <div className="grid grid-cols-2 gap-px bg-gray-200 md:grid-cols-4">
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
      </div>
    </section>
  );
}
