const brands = [
  { name: "Amazon", logo: "/logos/amazon.svg" },
  { name: "AMD", logo: "/logos/amd.svg" },
  { name: "Facebook", logo: "/logos/facebook.svg" },
  { name: "Logitech", logo: "/logos/logitech.svg" },
  { name: "Apper", logo: "/logos/apper.svg" },
  { name: "Hooli", logo: "/logos/hooli.svg" },
  { name: "FedEx", logo: "/logos/fedex.svg" },
  { name: "PayPal", logo: "/logos/paypal.svg" },
  { name: "Netflix", logo: "/logos/netflix.svg" },
  { name: "Spotify", logo: "/logos/spotify.svg" },
];

function BrandCard({ name, logo }) {
  return (
    <li className="group flex h-20 items-center justify-center rounded-xl bg-neutral-100 px-6 transition duration-300 hover:-translate-y-1 hover:shadow-md">
      <img
        src={logo}
        alt={name}
        loading="lazy"
        className="max-h-9 w-auto max-w-[130px] object-contain opacity-50 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
      />
    </li>
  );
}

export default function PopularBrands() {
  return (
    <section className="bg-white px-4 py-12 sm:px-10">
      <h2 className="mb-9 text-center text-3xl font-semibold text-black sm:text-4xl">
        Popular Brands
      </h2>

      <ul className="mx-auto grid max-w-[1760px] grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-5">
        {brands.map((brand) => (
          <BrandCard key={brand.name} {...brand} />
        ))}
      </ul>
    </section>
  );
}
