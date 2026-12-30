import { useState } from "react";
import mail1 from "../../assets/images/mail/mail1.jpeg";
import mail2 from "../../assets/images/mail/mail2.jpeg";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // send `email` to your API here
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="mx-auto flex flex-col items-center justify-center gap-6 bg-white px-4 py-12 sm:px-10 lg:flex-row lg:items-stretch lg:gap-10 min-[1560px]:max-w-[2000px] min-[2560px]:gap-16 min-[2560px]:px-16 min-[2560px]:py-20">
      {/* Promo card */}
      <div
        className="relative min-h-72 overflow-hidden rounded-xl bg-teal-50 bg-no-repeat bg-right-bottom bg-[length:auto_100%] px-6 py-4 sm:px-10 sm:py-10 lg:flex-[2] min-[2560px]:min-h-[32rem] min-[2560px]:px-6 min-[2560px]:py-6"
        style={{ backgroundImage: `url(${mail1})` }}
      >
        <div className="relative max-w-sm">
          <h3 className="text-2xl font-semibold text-black min-[2560px]:text-4xl">
            Didn't Find Anything Interesting?
          </h3>
          <p className="mt-3 text-lg text-neutral-500 min-[2560px]:mt-6 min-[2560px]:text-2xl">
            Perhaps you will find something among our promotions!
          </p>
          <a
            href="/promotions"
            className="mt-4 inline-block text-lg font-semibold text-teal-700 hover:underline min-[2560px]:mt-6 min-[2560px]:text-2xl"
          >
            All Promotions
          </a>
        </div>
      </div>

      {/* Email card */}
      <div
        className="relative flex min-h-72 items-center rounded-xl bg-teal-50 bg-no-repeat bg-right-bottom bg-[length:auto_100%] p-6 sm:p-10 lg:flex-[3] min-[2560px]:min-h-[32rem] min-[2560px]:p-16"
        style={{ backgroundImage: `url(${mail2})` }}
      >
        <div className="relative w-full max-w-lg">
          <h3 className="text-2xl font-semibold text-neutral-900 min-[2560px]:text-4xl">
            Get the most interesting offers first to you!
          </h3>

          <form
            onSubmit={handleSubmit}
            className="mt-5 flex items-center rounded-lg border border-neutral-200 bg-white focus-within:border-teal-700 min-[2560px]:mt-8"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubscribed(false);
              }}
              placeholder="Your Email"
              aria-label="Your Email"
              className="min-w-0 flex-1 bg-transparent px-5 py-3 text-lg outline-none min-[2560px]:px-7 min-[2560px]:py-5 min-[2560px]:text-2xl"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className={`px-5 text-3xl font-light hover:text-teal-700 min-[2560px]:px-7 min-[2560px]:text-5xl ${email ? "text-teal-700" : "text-neutral-300"}`}
            >
              +
            </button>
          </form>

          {subscribed && (
            <p role="status" className="mt-3 text-teal-700">
              Thanks for subscribing!
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
