import React from "react";
import header1 from "../../assets/images/header1.jpeg";
import header2 from "../../assets/images/header2.jpeg";
import header3 from "../../assets/images/header3.jpeg";
import header4 from "../../assets/images/header4.jpeg";

const Header = () => {
  return (
    <div className="w-full md:px-20 py-5 flex justify-center bg-gray-200 flex-col  sm:gap-15 md:gap-20 gap-5  ">
      <div
        className="grid w-[400px] w-full px-2 grid-cols-1 gap-4 md:h-[420px] md:grid-cols-[1.5fr_0.7fr_1fr] 2xl:max-w-350 min-[2560px]:max-w-[2400px]
       2xl:px-4 mx-auto"
      >
        {/* Left Large Box */}
        <div className="group relative h-[400px] w-full overflow-hidden rounded-xl md:h-full">
          <img
            src={header1}
            alt="Header 1"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/45" />
          <div className="absolute inset-0 flex flex-col justify-center p-6 text-white md:p-8">
            <p className="text-sm font-medium uppercase tracking-widest">
              New Collection
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Discover Your Style
            </h2>
            <p className="mt-3 text-sm md:text-base">
              Explore our latest collection.
            </p>
            <button className="mt-5 w-fit rounded-md bg-white px-6 py-3 text-sm font-semibold text-black transition-all duration-300 hover:bg-teal-600 hover:text-white">
              Shop Now
            </button>
          </div>
        </div>

        {/* Middle Box */}
        <div className="group relative h-[300px] w-full overflow-hidden rounded-xl md:h-full">
          <img
            src={header2}
            alt="Header 2"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/45" />
          <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
            <p className="text-sm uppercase tracking-widest">Special Offer</p>
            <h2 className="mt-2 text-2xl font-bold">Smart Gadgets</h2>
            <button className="mt-4 w-fit border-b-2 border-white pb-1 text-sm font-semibold hover:text-teal-300">
              Explore Now →
            </button>
          </div>
        </div>

        {/* Right Boxes */}
        <div className="flex w-full flex-col gap-4 md:h-full">
          <div className="group relative h-[220px] w-full overflow-hidden rounded-xl md:min-h-0 md:flex-1">
            <img
              src={header3}
              alt="Header 3"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/45" />
            <div className="absolute inset-0 flex flex-col justify-center p-5 text-white">
              <p className="text-xs uppercase tracking-widest">Trending</p>
              <h2 className="mt-2 text-2xl font-bold">Audio & Music</h2>
              <button className="mt-3 w-fit text-sm font-semibold hover:text-teal-300">
                Shop Now →
              </button>
            </div>
          </div>

          <div className="group relative h-[220px] w-full overflow-hidden rounded-xl md:min-h-0 md:flex-1">
            <img
              src={header4}
              alt="Header 4"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/45" />
            <div className="absolute inset-0 flex flex-col justify-center p-5 text-white">
              <p className="text-xs uppercase tracking-widest">Best Deals</p>
              <h2 className="mt-2 text-2xl font-bold">Latest Accessories</h2>
              <button className="mt-3 w-fit text-sm font-semibold hover:text-teal-300">
                Discover More →
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className=" flex justify-center flex-wrap gap-2 px-2  mx-auto">
        <div className="flex items-center md:w-65 w-[300px] gap-3 bg-white py-3 px-5  rounded">
          <i className="ri-discount-percent-fill text-2xl"></i>
          <p className="w-50">
            Log in{" "}
            <span className="text-green-700 font-bold">
              get up to 50% discounts
            </span>
          </p>
        </div>
        <div className=" flex items-center md:w-65 w-[300px] gap-3 bg-white py-3 px-5 rounded">
          <i className="ri-store-2-line text-2xl"></i>
          <p className="w-50">Open new stores in your city</p>
        </div>
        <div className="hidden md:flex items-center md:w-65 w-[300px] gap-3 bg-white py-3 px-5 rounded">
          <i className=" ri-truck-line text-2xl"></i>
          <p className="w-50">Free fast express delivery with tracking</p>
        </div>
        <div className="hidden md:flex  items-center md:w-65 w-[300px] gap-3 bg-white py-3 px-5 rounded">
          <i className="ri-shield-check-line text-2xl"></i>
          <p className="w-50   ">Equipment loose and damage insurance</p>
        </div>
        <div className="flex items-center md:w-65 w-[300px] gap-3 bg-white py-3 px-5 rounded">
          <i className="ri-bank-card-line text-2xl"></i>
          <p className="w-50">Installment without overpayments</p>
        </div>
      </div>
    </div>
  );
};

export default Header;
