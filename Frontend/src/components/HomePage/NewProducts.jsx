import { useEffect, useRef } from "react";
import a1 from "../../assets/images/a1.jpg";
import a2 from "../../assets/images/a2.jpg";
import a3 from "../../assets/images/a3.jpg";
import a4 from "../../assets/images/a4.jpg";
import a5 from "../../assets/images/a5.jpg";
import a6 from "../../assets/images/a6.jpg";
// Put your images in public/products/
const products = [
  {
    id: 1,
    category: "iPad & Tablets",
    name: "Ring Wi-Fi Video Doorbell",
    image: a1,
    price: 2770,
  },
  {
    id: 2,
    category: "Smart Home",
    name: "Ring Stick Up Cam Battery",
    image: a2,
    price: 130,
    oldPrice: 159.99,
  },
  {
    id: 3,
    category: "Daily Deals",
    name: "Apple iPhone 15 Pro Max 256GB",
    image: a3,
    price: 1345,
    maxPrice: 1945,
  },
  {
    id: 4,
    category: "iPad & Tablets",
    name: "Arlo Spotlight Camera Security",
    image: a4,
    price: 2500,
    oldPrice: 2770,
  },
  {
    id: 5,
    category: "Cell Phones",
    name: "iPhone 14",
    image: a5,
    price: 450,
    maxPrice: 650,
  },
  {
    id: 6,
    category: "Cell Phones",
    name: "iPhone 14",
    image: a6,
    price: 450,
    maxPrice: 650,
  },
];

const money = (n) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const Icon = ({ d, fill = "none", className = "h-5 w-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

const actions = [
  {
    label: "Add to wishlist",
    d: "M12 20s-8-4.9-8-10.6A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.4C20 15.1 12 20 12 20Z",
  },
  {
    label: "Compare",
    d: "M20 11a8 8 0 0 0-14.5-4M5 3v4h4M4 13a8 8 0 0 0 14.5 4M19 21v-4h-4",
  },
  {
    label: "Quick view",
    d: "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  },
];

function Stars({ rating = 5 }) {
  return (
    <div
      className="flex text-teal-700 "
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= rating ? "" : "text-gray-300"}>
          ★
        </span>
      ))}
    </div>
  );
}

function ProductCard({
  category,
  name,
  image,
  price,
  oldPrice,
  maxPrice,
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
}) {
  return (
    <article className="group w-[75%] shrink-0 snap-start sm:w-80 [@media(min-width:2560px)]:w-[min(15vw,560px)]">
      <div className="relative flex h-72 items-center justify-center [@media(min-width:2560px)]:h-[30rem]">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />

        <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center gap-3 opacity-0 transition group-focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100">
          {actions.map(({ label, d }) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                if (label === "Add to wishlist") onToggleFavorite();
                if (label === "Compare") onToggleCompare();
              }}
              aria-label={
                label === "Add to wishlist" && isFavorite
                  ? "Remove from wishlist"
                  : label === "Compare" && isCompared
                    ? "Remove from comparison"
                    : label
              }
              aria-pressed={
                label === "Add to wishlist"
                  ? isFavorite
                  : label === "Compare"
                    ? isCompared
                    : undefined
              }
              title={
                label === "Add to wishlist" && isFavorite
                  ? "Remove from wishlist"
                  : label === "Compare" && isCompared
                    ? "Remove from comparison"
                    : label
              }
              className={`grid h-12 w-12 place-items-center rounded-full bg-white shadow-md transition ${
                (label === "Add to wishlist" && isFavorite) ||
                (label === "Compare" && isCompared)
                  ? "text-teal-700 hover:bg-white hover:text-teal-700"
                  : "hover:bg-teal-700 hover:text-white"
              }`}
            >
              <Icon
                d={d}
                fill={
                  label === "Add to wishlist" && isFavorite
                    ? "currentColor"
                    : "none"
                }
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 space-y-1 [@media(min-width:2560px)]:mt-10">
        <p className="text-sm text-gray-500">{category}</p>
        <h3 className="truncate text-lg font-medium text-black">{name}</h3>
        <Stars />
        <p className="pt-2 text-lg text-gray-600">
          {oldPrice ? (
            <>
              <del className="mr-2">{money(oldPrice)}</del>
              <span className="text-teal-700">{money(price)}</span>
            </>
          ) : maxPrice ? (
            `${money(price)} – ${money(maxPrice)}`
          ) : (
            money(price)
          )}
        </p>
      </div>
    </article>
  );
}

export default function NewArrivals({
  favorites = [],
  onToggleFavorite = () => {},
  comparisons = [],
  onToggleCompare = () => {},
}) {
  const track = useRef(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const firstCard = el.children[products.length];
    if (firstCard) {
      el.scrollLeft = firstCard.offsetLeft - el.offsetLeft;
    }
  }, []);

  const scroll = (dir) => {
    const el = track.current;
    if (!el || !el.children.length) return;

    const cards = Array.from(el.children);
    const trackLeft = el.getBoundingClientRect().left;
    const positions = cards.map(
      (card) => card.getBoundingClientRect().left - trackLeft + el.scrollLeft,
    );
    const currentIndex = positions.reduce(
      (closest, position, index) =>
        Math.abs(position - el.scrollLeft) <
        Math.abs(positions[closest] - el.scrollLeft)
          ? index
          : closest,
      0,
    );
    let nextIndex = currentIndex + dir;
    const cycleLength = products.length;

    // Reposition to an identical copy before reaching either end of the track.
    if (nextIndex < 0) {
      currentIndex += cycleLength;
      nextIndex += cycleLength;
      el.scrollLeft = positions[currentIndex];
    } else if (nextIndex >= cards.length) {
      currentIndex -= cycleLength;
      nextIndex -= cycleLength;
      el.scrollLeft = positions[currentIndex];
    }

    el.scrollTo({ left: positions[nextIndex], behavior: "smooth" });
  };

  const arrow =
    "absolute top-36 z-10 grid h-14 w-14 -translate-y-1/2 place-items-center rounded-full border border-gray-200 bg-white text-slate-900 shadow-sm transition hover:bg-slate-900 hover:text-white [@media(min-width:2560px)]:top-[15rem] [@media(min-width:2560px)]:h-16 [@media(min-width:2560px)]:w-16";

  return (
    <section className="mb-10 bg-white px-15 py-8 min-[1700px]:px-[20vw] min-[2000px]:py-16">
      <h2 className="mb-12 text-center text-2xl font-bold text-black md:text-3xl [@media(min-width:2560px)]:mb-16 [@media(min-width:2560px)]:text-3xl">
        New Arrival Products
      </h2>

      <div className="relative">
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label="Previous products"
          className={`${arrow} left-2`}
        >
          <Icon d="m15 5-7 7 7 7" className="h-7 w-7" />
        </button>

        <div
          ref={track}
          className="flex snap-x snap-mandatory gap-8 overflow-x-auto px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [@media(min-width:2560px)]:justify-center [@media(min-width:2560px)]:gap-12 "
        >
          {[...products, ...products, ...products].map((p, index) => (
            <ProductCard
              key={`${p.id}-${index}`}
              {...p}
              isFavorite={favorites.some((favorite) => favorite.id === p.id)}
              onToggleFavorite={() => onToggleFavorite(p)}
              isCompared={comparisons.some((item) => item.id === p.id)}
              onToggleCompare={() => onToggleCompare(p)}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label="Next products"
          className={`${arrow} right-2`}
        >
          <Icon d="m9 5 7 7-7 7" className="h-7 w-7" />
        </button>
      </div>
    </section>
  );
}
