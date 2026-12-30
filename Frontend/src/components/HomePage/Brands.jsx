import brand1 from "../../assets/images/brands/brand1.png";
import brand2 from "../../assets/images/brands/brand2.png";
import brand3 from "../../assets/images/brands/brand3.png";
import brand4 from "../../assets/images/brands/brand4.png";
import brand5 from "../../assets/images/brands/brand5.png";
import brand6 from "../../assets/images/brands/brand6.png";
import brand7 from "../../assets/images/brands/brand7.png";
import brand8 from "../../assets/images/brands/brand8.png";
import brand9 from "../../assets/images/brands/brand9.png";
import brand10 from "../../assets/images/brands/brand10.png";

const brands = [
  { name: "Amazon", logo: brand1 },
  { name: "AMD", logo: brand2 },
  { name: "Facebook", logo: brand3 },
  { name: "Logitech", logo: brand4 },
  { name: "Apper", logo: brand5 },
  { name: "Hooli", logo: brand6 },
  { name: "FedEx", logo: brand7 },
  { name: "PayPal", logo: brand8 },
  { name: "Netflix", logo: brand9 },
  { name: "Spotify", logo: brand10 },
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
