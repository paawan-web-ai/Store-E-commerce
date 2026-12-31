import { Link, useNavigate } from "react-router-dom";

export default function Breadcrumb({ current = "Shop" }) {
  const navigate = useNavigate();

  return (
    <div className="bg-[#f5f5f5] px-4 py-4 text-sm sm:px-16 sm:text-md min-[2560px]:py-10 min-[2560px]:text-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <nav className="flex items-center gap-2 min-[2560px]:gap-5">
          <Link to="/" className="text-black">
            Home
          </Link>
          <span className="text-gray-400">›</span>
          <span className="text-gray-500">{current}</span>
        </nav>

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-gray-500 hover:text-black min-[2560px]:gap-3"
        >
          <span>‹</span>
          Return to previous page
        </button>
      </div>
    </div>
  );
}
