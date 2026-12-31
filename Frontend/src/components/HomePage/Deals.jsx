import { useEffect, useState } from "react";
import deal1 from "../../assets/images/deal1.jpeg";
import a2 from "../../assets/images/a2.jpg";
import a3 from "../../assets/images/a2.jpg";
import deal2 from "../../assets/images/deal2.jpg";

const deals = [
  {
    id: "fujifilm-instax-link-wide",
    name: "Fujifilm INSTAX LINK WIDE",
    image: deal2,
    oldPrice: 149.7,
    price: 130,
    available: 90,
    sold: 0,
    endsAt: "2027-10-22T00:00:00",
  },
  {
    id: 2,
    name: "Ring Stick Up Cam Battery",
    image: a2,
    oldPrice: 159.99,
    price: 130,
    available: 189,
    sold: 0,
    endsAt: "2027-02-27T00:00:00",
  },
  {
    id: "homepod",
    name: "HomePod",
    image: deal2,
    oldPrice: 299,
    price: 279,
    available: 45,
    sold: 12,
    endsAt: "2027-03-15T00:00:00",
  },
  {
    id: "jbl-go-2",
    name: "JBL Go 2",
    image: a3,
    oldPrice: 38.48,
    price: 29.99,
    available: 120,
    sold: 30,
    endsAt: "2027-04-10T00:00:00",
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
      aria-hidden="true"
    >
      <path d={icon} />
    </svg>
  );
}

// Countdown Component
function Countdown({ endsAt }) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const seconds = Math.max(
    0,
    Math.floor((new Date(endsAt).getTime() - now) / 1000),
  );

  const units = [
    {
      label: "Days",
      value: Math.floor(seconds / 86400),
    },
    {
      label: "Hours",
      value: Math.floor(seconds / 3600) % 24,
    },
    {
      label: "Mins",
      value: Math.floor(seconds / 60) % 60,
    },
    {
      label: "Secs",
      value: seconds % 60,
    },
  ];

  return (
    <div className="mx-3 grid grid-cols-4 rounded bg-gray-100 py-3 text-center">
      {units.map((unit) => (
        <div key={unit.label}>
          <div className="text-xl font-semibold tabular-nums">{unit.value}</div>
          <div className="text-sm text-gray-500">{unit.label}</div>
        </div>
      ))}
    </div>
  );
}

// Product Actions Component
function ProductActions({
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
}) {
  return (
    <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center gap-3 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100 ">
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
          className={`grid h-12 w-12 place-items-center rounded-full bg-white shadow-md transition ${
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

// Deal Card Component
function DealCard({
  deal,
  isFavorite,
  onToggleFavorite,
  isCompared,
  onToggleCompare,
}) {
  const { name, image, oldPrice, price, available, sold, endsAt } = deal;

  const total = sold + available;
  const soldPercentage = total > 0 ? (sold / total) * 100 : 0;

  return (
    <article className="group ">
      <div className="relative flex h-72 items-center justify-center">
        <span className="absolute left-6 top-0 rounded-md border border-black bg-white px-3 py-1 text-sm">
          SALE!
        </span>

        <img
          src={image}
          alt={name}
          loading="lazy"
          className="max-h-full max-w-full object-contain"
        />

        <ProductActions
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
          isCompared={isCompared}
          onToggleCompare={onToggleCompare}
        />
      </div>

      <h3 className="mt-6 text-lg font-medium">{name}</h3>

      <p className="mt-2">
        <del className="mr-2 text-gray-400">${oldPrice.toFixed(2)}</del>$
        {price.toFixed(2)}
      </p>

      <div className="mt-4 flex justify-between text-gray-500">
        <span>
          Available: <span className="text-green-700">{available}</span>
        </span>

        <span>Sold: {sold}</span>
      </div>

      <div className="mb-8 mt-1 h-1 rounded bg-gray-200">
        <div
          className="h-full rounded bg-teal-700"
          style={{ width: `${soldPercentage}%` }}
        />
      </div>

      <Countdown endsAt={endsAt} />
    </article>
  );
}

// Deals Slider Component
function DealsOfTheDay({
  favorites,
  onToggleFavorite,
  comparisons,
  onToggleCompare,
}) {
  const [start, setStart] = useState(0);

  function previousDeal() {
    setStart((current) => (current - 1 + deals.length) % deals.length);
  }

  function nextDeal() {
    setStart((current) => (current + 1) % deals.length);
  }

  const visibleDeals = [deals[start], deals[(start + 1) % deals.length]];

  return (
    <div className="rounded-2xl border-2 border-black px-8 py-10 md:px-16">
      <h2 className="mb-8 text-center text-2xl font-semibold">
        Deals Of The Day
      </h2>

      <div className="relative grid gap-6 sm:grid-cols-2">
        {visibleDeals.map((deal) => (
          <DealCard
            key={deal.id}
            deal={deal}
            isFavorite={favorites.some((favorite) => favorite.id === deal.id)}
            onToggleFavorite={() => onToggleFavorite(deal)}
            isCompared={comparisons.some((item) => item.id === deal.id)}
            onToggleCompare={() => onToggleCompare(deal)}
          />
        ))}

        <button
          type="button"
          aria-label="Previous deal"
          onClick={previousDeal}
          className="absolute -left-6 top-60 md:-left-10"
        >
          <Icon icon="m15 5-7 7 7 7" className="h-8 w-8" />
        </button>

        <button
          type="button"
          aria-label="Next deal"
          onClick={nextDeal}
          className="absolute -right-6 top-60 md:-right-10"
        >
          <Icon icon="m9 5 7 7-7 7" className="h-8 w-8" />
        </button>
      </div>
    </div>
  );
}

// Banner Tile Component
function Tile({ title, text, image }) {
  return (
    <a
      href="#"
      className="flex min-h-80 flex-col items-center justify-end rounded-xl bg-neutral-800 bg-cover bg-center px-4 pb-20 text-center text-white"
      style={{ backgroundImage: `url(${image})` }}
    >
      <h3 className="text-3xl font-bold">{title}</h3>

      <p className="mt-3 text-lg">{text}</p>
    </a>
  );
}

// Headphones Banner Component
function HeadphonesBanner() {
  return (
    <div
      className="flex min-h-80 flex-col items-start justify-center rounded-xl bg-stone-300 bg-cover bg-center px-10 sm:col-span-2 md:px-16"
      style={{
        backgroundImage: "url(/src/assets/images/deal1.jpeg)",
      }}
    >
      <h3 className="text-4xl font-bold">Headphones</h3>

      <p className="mt-3 text-xl">Integrated Control and Mode</p>

      <button
        type="button"
        className="mt-9 rounded-xl bg-teal-700 px-6 py-4 text-lg font-semibold text-white transition hover:bg-teal-800"
      >
        See Category
      </button>
    </div>
  );
}

// Main Deals Section
export default function DealsSection({
  favorites = [],
  onToggleFavorite = () => {},
  comparisons = [],
  onToggleCompare = () => {},
}) {
  return (
    <section className="mx-auto grid w-full max-w-screen-2xl gap-6 p-4 xl:grid-cols-2 mb-20 px-2 2xl:max-w-[1920px] 2xl:gap-10 2xl:px-24 [@media(min-width:2560px)]:max-w-[1920px] [@media(min-width:2560px)]:gap-12 [@media(min-width:43560px)]:px-32">
      <DealsOfTheDay
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
        comparisons={comparisons}
        onToggleCompare={onToggleCompare}
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <HeadphonesBanner />

        <Tile
          title="Wireless Charger"
          text="Qi-Certified Fast Charging Pad"
          image="/src/assets/images/deal3.jpeg"
        />

        <Tile
          title="Protection Cover"
          text="Premium Transparent Hybrid Soft"
          image="/src/assets/images/deal4.jpeg"
        />
      </div>
    </section>
  );
}
