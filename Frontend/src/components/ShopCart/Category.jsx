const categories = [
  { name: "Shop All", text: "ALL", style: "bg-gray-100 text-black" },
  { name: "New Arrivals", text: "NEW", style: "bg-green-50 text-green-600" },
  { name: "Sale", text: "SALE", style: "bg-red-50 text-red-600" },
  { name: "Daily Deals", image: "/categories/deals.png" },
  { name: "Audio", image: "/categories/audio.png" },
  { name: "Camera & Drone", image: "/categories/camera.png" },
  { name: "Cell Phones", image: "/categories/phone.png" },
  { name: "Computers", image: "/categories/computer.png" },
  { name: "iPad & Tablets", image: "/categories/tablet.png" },
  { name: "Portable Speakers", image: "/categories/speaker.png" },
];

export default function CategoryList({ active = "Shop All", onSelect }) {
  return (
    <div
      className="mx-auto mt-20 flex w-full max-w-none gap-6 overflow-x-auto
[scrollbar-width:none] [&::-webkit-scrollbar]:hidden
px-4 py-4
2xl:max-w-8xl 2xl:overflow-x-hidden  xl:justify-center xl:gap-10 2xl:gap-15"
    >
      {categories.map((item) => (
        <button
          key={item.name}
          onClick={() => onSelect?.(item.name)}
          className="flex shrink-0 flex-col items-center gap-3"
        >
          <div
            className={`flex h-20 w-20 items-center justify-center rounded-full text-sm font-bold ${
              item.style || "bg-gray-100"
            }`}
          >
            {item.image ? (
              <img
                src={item.image}
                alt=""
                className="h-12 w-12 object-contain"
              />
            ) : (
              item.text
            )}
          </div>

          <span
            className={`text-sm font-medium ${
              active === item.name ? "underline underline-offset-4" : ""
            }`}
          >
            {item.name}
          </span>
        </button>
      ))}
    </div>
  );
}
