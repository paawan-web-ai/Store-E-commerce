import keyboard from "../../assets/images/shopjsx/keyboard.png";

export default function KeyboardBanner({ image = keyboard }) {
  return (
    <section className="px-4 py-8 md:px-6 md:py-10">
      <div className="mx-auto flex w-full max-w-screen-2xl flex-col items-center rounded-lg bg-[#00796b] px-6 py-8 md:relative md:h-84 md:flex-row md:px-20 md:py-0">
        <div className="flex-1 text-white md:max-w-[55%]">
          <p className="text-2xl">Find the right keyboard for you</p>
          <h2 className="mt-2 text-5xl font-bold leading-tight">
            Keyboards That Have <br /> You Covered.
          </h2>

          <div className="mt-4 flex items-center gap-10">
            <div>
              <p className="text-xl font-semibold">NOW ON SALE</p>
              <p className="text-xl font-bold text-yellow-400">45% Flat</p>
            </div>
            <button className="rounded-md bg-black px-4 py-2 text-sm font-medium hover:bg-gray-800">
              Shop Now
            </button>
          </div>
        </div>

        <img
          src={image}
          alt="Tablet with keyboard"
          className="mt-6 w-full max-w-sm object-contain md:absolute md:right-10 md:top-[-2rem] md:z-10 md:mt-0 md:h-[calc(100%+7rem)] md:max-w-none md:w-auto md:drop-shadow-2xl"
        />
      </div>
    </section>
  );
}
