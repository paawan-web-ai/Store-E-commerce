import {
  FaFacebookF,
  FaXTwitter,
  FaInstagram,
  FaYoutube,
  FaTelegram,
} from "react-icons/fa6";

import logo from "../../assets/images/whitelogo.png";

import visa from "../../assets/images/payment/visa.webp";
import master from "../../assets/images/payment/master.png";
import paypal from "../../assets/images/payment/paypal.png";
import upi from "../../assets/images/payment/upi.webp";
import apple from "../../assets/images/payment/apple.webp";
import google from "../../assets/images/payment/google.png";

const columns = [
  {
    title: "Our Story",
    links: [
      "Company Profile",
      "Our Facility",
      "Commitment To Quality",
      "Contract Manufacturing",
      "Our Awards",
    ],
  },
  {
    title: "Categories",
    links: [
      "Smartphone",
      "Gaming Laptop",
      "Smart Home",
      "Major Appliances",
      "Technologies",
    ],
  },
  {
    title: "Quick Link",
    links: ["Blog", "Subscription", "Announcements", "FAQ’s"],
  },
  {
    title: "Contact Us",
    links: [
      "Become a Seller",
      "Contract Manufacturing",
      "Terms & Condition",
      "Career with us",
      "Consumer enquiry",
    ],
  },
];

const socials = [
  { label: "Facebook", Icon: FaFacebookF },
  { label: "X", Icon: FaXTwitter },
  { label: "Instagram", Icon: FaInstagram },
  { label: "YouTube", Icon: FaYoutube },
  { label: "Telegram", Icon: FaTelegram },
];

const payments = [
  {
    name: "Visa",
    image: visa,
  },
  { name: "Mastercard", image: master },
  { name: "PayPal", image: paypal },
  { name: "UPI", image: upi },
  { name: "Apple Pay", image: apple },
  { name: "Google Pay", image: google },
];

export default function Footer() {
  return (
    <footer className="bg-[#222] px-6 pt-16 text-white sm:px-12 lg:pt-20">
      <div className="grid gap-10 pb-20 sm:grid-cols-2 lg:grid-cols-[1.6fr_1.1fr_0.9fr_0.8fr_1fr]">
        <div>
          <img src={logo} alt="YourStore" className="h-20 w-auto" />
          <p className="mt-9 text-lg text-neutral-400">Call us 24/7</p>
          <a href="tel:+10000000000" className="text-4xl font-semibold">
            +1 000 000 0000
          </a>
          <address className="mt-8 text-lg not-italic leading-9">
            Your street, City, Country
            <br />
            <a href="mailto:contact@example.com" className="underline">
              contact@example.com
            </a>
          </address>
          <div className="mt-7 flex gap-6 text-2xl">
            {socials.map(({ label, Icon }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="hover:text-teal-400"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {columns.map(({ title, links }) => (
          <nav key={title}>
            <h3 className="mb-9 text-2xl font-semibold text-neutral-500">
              {title}
            </h3>
            <ul className="space-y-5 text-lg">
              {links.map((link) => (
                <li key={link}>
                  <a href="#" className="transition hover:text-teal-400">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="flex flex-col gap-6 border-t border-neutral-700 py-16 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-lg">
          Copyright © {new Date().getFullYear()} YourStore. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-4 text-lg">We Using Safe Payment For</span>
          {payments.map(({ name, image }) => (
            <div
              key={name}
              className="flex h-12 w-[75px] items-center justify-center rounded-md border border-neutral-700 p-2 transition hover:border-teal-400"
            >
              <img
                src={image}
                alt={name}
                title={name}
                className="max-h-[42px] max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-white text-2xl text-black shadow-lg hover:bg-teal-700 hover:text-white"
      >
        ↑
      </button>
    </footer>
  );
}
