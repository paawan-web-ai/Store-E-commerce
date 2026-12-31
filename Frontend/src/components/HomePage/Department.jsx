import React, { useState } from "react";
import { NavLink } from "react-router-dom";
const Department = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showMore, setShowMore] = useState(false);

  const departments = [
    { name: "Audio", hasArrow: true },
    { name: "Camera & Drones", hasArrow: true },
    { name: "Cellphones", hasArrow: true },
    { name: "Computers", hasArrow: true },
    { name: "Daily Deals", hasArrow: true },
    { name: "iPad & Tablets", hasArrow: false },
    { name: "Portable Speakers", hasArrow: false },
    { name: "Smart Home", hasArrow: false },
    { name: "Wearable Tech", hasArrow: false },
  ];

  const visibleDepartments = showMore ? departments : departments.slice(0, 7);

  return (
    <div className=" flex justify-center bg-teal-100  ">
      <style>{`@keyframes departmentDropdownIn {
        from { opacity: 0; transform: translateY(-8px); }
        to { opacity: 1; transform: translateY(0); }
      }`}</style>
      <div
        className="w-full  px-4 py-2 lg:px-10 xl:px-20 hidden lg:flex   2xl:max-w-350 min-[2560px]:max-w-[2400px]
       2xl:px-8 "
      >
        <div className="flex w-full items-center justify-between">
          {/* Left Section */}
          <div className="flex items-center gap-8">
            {/* All Departments Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
            >
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex w-62 items-center justify-between rounded bg-white px-4 py-2 text-sm font-semibold text-gray-800 transition hover:bg-gray-100"
              >
                <span className="flex gap-2 items-center text-[16px]">
                  <i className="ri-apps-2-line text-lg font-normal bg-teal-600 text-white py-[2px] px-2 rounded-md"></i>
                  All Departments
                </span>

                <i
                  className={`ri-arrow-down-s-line text-xl transition-transform ${
                    isDropdownOpen ? "rotate-180" : ""
                  }`}
                ></i>
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div
                  className="absolute left-0 top-12 z-50 w-62 border border-gray-200 bg-white py-2 shadow-xl"
                  style={{ animation: "departmentDropdownIn 180ms ease-out" }}
                >
                  {visibleDepartments.map((department) => (
                    <div
                      key={department.name}
                      className="flex cursor-pointer items-center justify-between px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-100 hover:text-teal-600"
                    >
                      <span>{department.name}</span>

                      {department.hasArrow && (
                        <i className="ri-arrow-right-s-line text-lg"></i>
                      )}
                    </div>
                  ))}

                  {/* Show More / Show Less */}
                  <button
                    onClick={() => setShowMore(!showMore)}
                    className="flex w-full items-center justify-center gap-2 border-t border-gray-100 py-3 text-sm font-semibold text-teal-600 hover:bg-gray-50"
                  >
                    {showMore ? "Show Less" : "Show More"}

                    <i
                      className={`${
                        showMore ? "ri-arrow-up-s-line" : "ri-arrow-down-s-line"
                      } text-lg`}
                    ></i>
                  </button>
                </div>
              )}
            </div>

            {/* Navigation Links */}
            <div className=" flex items-center gap-8 text-sm font-medium ">
              <a href="/" className="transition hover:text-teal-600">
                Home
              </a>
              <NavLink
                to="/shop"
                className={({ isActive }) =>
                  isActive
                    ? "text-teal-500 font-semibold"
                    : "text-black transition hover:text-teal-600"
                }
              >
                Shop
              </NavLink>

              <a href="/story" className="transition hover:text-teal-600">
                Our Story
              </a>
              <a href="/blog" className="transition hover:text-teal-600">
                Blog
              </a>
              <a href="/contact" className="transition hover:text-teal-600">
                Contacts
              </a>
            </div>
          </div>

          {/* Right Section */}
          <div className=" items-center gap-7 flex">
            <button className="flex items-center gap-1 text-sm font-bold">
              English
              <i className="ri-arrow-down-s-line"></i>
            </button>

            <button className="flex items-center gap-1 text-sm font-bold">
              USD
              <i className="ri-arrow-down-s-line"></i>
            </button>

            <button className="rounded bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800">
              Sale! 30% OFF!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Department;
