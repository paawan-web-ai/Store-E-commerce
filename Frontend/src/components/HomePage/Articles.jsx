import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import a1 from "../../assets/images/articles/a1.jpg";
import a2 from "../../assets/images/articles/a2.jpg";
import a3 from "../../assets/images/articles/a3.jpg";
import a4 from "../../assets/images/articles/a4.jpg";
import a5 from "../../assets/images/articles/a5.jpg";

const articles = [
  {
    id: 1,
    day: "08",
    month: "APR",
    title: "13 YouTube Ads Targeting Options",
    image: a1,
  },
  {
    id: 2,
    day: "14",
    month: "MAY",
    title: "Learn about the Google Pixel",
    image: a2,
  },
  {
    id: 3,
    day: "02",
    month: "JAN",
    title: "Announcing the new Fitbits Charge",
    image: a3,
  },
  {
    id: 4,
    day: "14",
    month: "FEB",
    title: "Your Conversion Rate on Amazon",
    image: a4,
  },
  {
    id: 5,
    day: "21",
    month: "MAR",
    title: "Choosing the Right Speaker",
    image: a5,
  },
];

function ArticleCard({ day, month, title, image }) {
  return (
    <article className="group w-full shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] min-[2560px]:w-[calc(20%-19.2px)]">
      <div className="relative aspect-[25/16] overflow-hidden rounded-xl bg-neutral-100">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute left-5 top-5 flex h-16 w-16 flex-col items-center justify-center rounded-full bg-white leading-tight min-[2560px]:left-7 min-[2560px]:top-7 min-[2560px]:h-24 min-[2560px]:w-24">
          <span className="text-2xl font-semibold min-[2560px]:text-4xl">
            {day}
          </span>
          <span className="text-xs min-[2560px]:text-base">{month}</span>
        </div>
        <span className="absolute bottom-3 left-3 rounded bg-teal-700 px-2 py-1 text-xs font-semibold text-white">
          Audio Electronics
        </span>
      </div>

      <h3 className="mt-5 truncate text-lg font-medium text-black min-[2560px]:text-2xl">
        {title}
      </h3>
      <p className="mt-2 line-clamp-2 text-neutral-500 min-[2560px]:text-lg">
        A quick look at the latest news, tips and product updates from our team.
      </p>
    </article>
  );
}

export default function ArticleCarousel() {
  const [items, setItems] = useState(articles);
  const trackRef = useRef(null);
  const busy = useRef(false);
  const touchX = useRef(0);

  const slide = async (direction) => {
    if (busy.current) return;
    busy.current = true;

    const track = trackRef.current;
    const step = track.firstElementChild.offsetWidth + 24; // card + gap
    const shifted = `translateX(-${step}px)`;
    const options = { duration: 400, easing: "ease-in-out", fill: "forwards" };

    if (direction === 1) {
      const animation = track.animate(
        [{ transform: "translateX(0)" }, { transform: shifted }],
        options,
      );
      await animation.finished;
      flushSync(() => setItems(([first, ...rest]) => [...rest, first]));
      animation.cancel();
    } else {
      flushSync(() =>
        setItems((list) => [list[list.length - 1], ...list.slice(0, -1)]),
      );
      const animation = track.animate(
        [{ transform: shifted }, { transform: "translateX(0)" }],
        options,
      );
      await animation.finished;
      animation.cancel();
    }

    busy.current = false;
  };

  const handleTouchEnd = (e) => {
    const distance = touchX.current - e.changedTouches[0].clientX;
    if (Math.abs(distance) > 50) slide(distance > 0 ? 1 : -1);
  };

  const arrow =
    "pointer-events-auto absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-md hover:bg-black hover:text-white";

  return (
    <section className="mx-auto max-w-[2000px] bg-white px-4 py-12 sm:px-10 min-[1560px]:px-24 min-[1560px]:py-20">
      <h2 className="mb-10 text-center text-3xl font-semibold text-black sm:text-4xl min-[2560px]:mb-16 min-[2560px]:text-6xl">
        From Our Articles
      </h2>

      <div className="relative">
        <div
          className="overflow-hidden"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={handleTouchEnd}
        >
          <div ref={trackRef} className="flex gap-6">
            {items.map((article) => (
              <ArticleCard key={article.id} {...article} />
            ))}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-0">
          {/* invisible box with the same height as a card image */}
          <div className="aspect-[25/16] w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] min-[2560px]:w-[calc(20%-19.2px)]" />

          <button
            onClick={() => slide(-1)}
            aria-label="Previous"
            className={`${arrow} left-4`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-6 w-6"
            >
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>

          <button
            onClick={() => slide(1)}
            aria-label="Next"
            className={`${arrow} right-4`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-6 w-6"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
