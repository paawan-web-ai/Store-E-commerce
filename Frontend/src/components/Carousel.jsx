import { useState } from "react";

// Slides 2 and 3 are placeholders. Put images in public/banners/
const slides = [
  {
    eyebrow: "Experience Sound",
    title: "Freedom with AirPods",
    text: "Unleash Wireless Sound Freedom.",
    image: "/banners/airpods.jpg",
  },
  {
    eyebrow: "Pure Audio",
    title: "Immerse in Headphones",
    text: "Integrated Control and Mode.",
    image: "/banners/headphones.jpg",
  },
  {
    eyebrow: "On the Go",
    title: "Ultra Portable Sound",
    text: "Vibrant Colors with Rugged Fabric Design.",
    image: "/banners/portable.jpg",
  },
];

const arrows = [
  {
    label: "Previous slide",
    icon: "left",
    step: -1,
    position: "left-3 md:left-8",
  },
  {
    label: "Next slide",
    icon: "right",
    step: 1,
    position: "right-3 md:right-8",
  },
];

function Icon({ name, className = "h-6 w-6" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "left" ? (
        <path d="m15 18-6-6 6-6" />
      ) : (
        <path d="m9 18 6-6-6-6" />
      )}
    </svg>
  );
}

export default function HeroBanner() {
  const [active, setActive] = useState(0);
  const go = (step) =>
    setActive((i) => (i + step + slides.length) % slides.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured products"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      className="relative mx-auto mb-10 grid w-full overflow-hidden rounded-2xl bg-stone-200 sm:w-[calc(100%-4rem)] md:w-[calc(100%-6rem)] xl:w-[calc(100%-10rem)] min-[2560px]:w-[80%] min-[1400px]:max-w-[1700px]"
    >
      {slides.map((s, i) => (
        <div
          key={s.title}
          aria-hidden={i !== active}
          className={`flex min-h-[420px] items-center bg-cover bg-center transition-all duration-700 [grid-area:1/1] md:min-h-[550px] min-[2560px]:min-h-[1000px] ${i === active ? "visible opacity-100" : "invisible opacity-0"}`}
          style={{ backgroundImage: `url(${s.image})` }}
        >
          <div className="px-8 sm:px-16 md:px-36 min-[2560px]:px-64">
            <p className="text-2xl font-medium text-teal-700 min-[2560px]:text-5xl">
              {s.eyebrow}
            </p>
            <h2 className="mt-3 text-4xl font-bold text-black md:text-5xl min-[2560px]:text-8xl">
              {s.title}
            </h2>
            <div className="mt-7 h-[3px] w-20 bg-teal-700 min-[2560px]:mt-12 min-[2560px]:h-1 min-[2560px]:w-32" />
            <p className="mt-12 text-xl text-black md:text-2xl min-[2560px]:mt-16 min-[2560px]:text-4xl">
              {s.text}
            </p>
            <button
              type="button"
              className="mt-7 flex items-center gap-2 rounded-xl bg-teal-700 px-10 py-4 text-lg font-semibold text-white transition hover:bg-teal-800 min-[2560px]:mt-12 min-[2560px]:px-16 min-[2560px]:py-6 min-[2560px]:text-3xl"
            >
              Discover <Icon name="right" />
            </button>
          </div>
        </div>
      ))}

      {arrows.map(({ label, icon, step, position }) => (
        <button
          key={icon}
          type="button"
          aria-label={label}
          onClick={() => go(step)}
          className={`absolute top-1/2 z-10 -translate-y-1/2 rounded-full p-2 text-white drop-shadow-md transition hover:bg-black/30 ${position}`}
        >
          <Icon name={icon} className="h-9 w-9" />
        </button>
      ))}
    </section>
  );
}
