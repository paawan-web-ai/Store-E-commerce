const badge = (text) => (
  <>
    <rect x="2" y="4" width="20" height="16" rx="3" />
    <text
      x="12"
      y="15.5"
      textAnchor="middle"
      fontSize="10"
      fontWeight="800"
      fill="white"
    >
      {text}
    </text>
  </>
);

const line = {
  fill: "none",
  stroke: "white",
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const advantages = [
  { label: "Fee-Free Installment", icon: badge("0%") },
  {
    label: "Best Price Guarantee",
    icon: (
      <>
        <path d="M3 4h18v8c0 5-4 8-9 10-5-2-9-5-9-10V4Z" />
        <path d="m7.5 11.5 3 3 6-6" {...line} />
      </>
    ),
  },
  {
    label: "Bonus Program XStore",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M7 16V8l5 5 5-5v8" {...line} />
      </>
    ),
  },
  {
    label: "Pickup in 15 minutes",
    icon: (
      <>
        <path d="M9 1h6v3H9z" />
        <circle cx="12" cy="13" r="10" />
        <text
          x="12"
          y="16.5"
          textAnchor="middle"
          fontSize="10"
          fontWeight="800"
          fill="white"
        >
          15
        </text>
      </>
    ),
  },
  {
    label: "Convenient Delivery",
    icon: (
      <>
        <path d="M2 5h13v12H2zM16 9h3l3 4v4h-6z" />
        <circle cx="7" cy="18" r="2.5" />
        <circle cx="18" cy="18" r="2.5" />
      </>
    ),
  },
  {
    label: "Services and Services",
    icon: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path
          d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
        />
        <circle cx="12" cy="12" r="3" fill="white" />
      </>
    ),
  },
  {
    label: "Express Delivery in 2 Hours",
    icon: (
      <>
        <path d="M2 11h3l3-5h8l3 5h3v7H2z" />
        <circle cx="7" cy="18" r="2.5" />
        <circle cx="17" cy="18" r="2.5" />
      </>
    ),
  },
  {
    label: "Equipment Acceptance",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M7 9.5h10l-3-3M17 14.5H7l3 3" {...line} />
      </>
    ),
  },
];

export default function Advantages() {
  return (
    <section className="mx-auto mb-20 w-full max-w-[1800px] px-6 py-8 sm:px-10 lg:px-20 2xl:px-12 min-[1560px]:px-38 min-[1560px]:py-10">
      <h2 className="mb-12 text-center text-3xl font-semibold text-black md:text-4xl min-[2560px]:mb-16 min-[2560px]:text-6xl">
        Our Advantages
      </h2>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 min-[2560px]:gap-10">
        {advantages.map(({ label, icon }) => (
          <li
            key={label}
            className="flex items-center gap-6 rounded-xl bg-neutral-100 px-8 py-4 text-lg text-neutral-900 transition hover:-translate-y-0.5 hover:shadow-md min-[2560px]:gap-8 min-[2560px]:px-10 min-[2560px]:py-8 min-[2560px]:text-2xl"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6 shrink-0 fill-current text-teal-700 min-[2560px]:h-10 min-[2560px]:w-10"
              aria-hidden="true"
            >
              {icon}
            </svg>
            {label}
          </li>
        ))}
      </ul>
    </section>
  );
}
