import Image from "next/image";
import Link from "next/link";
import BackgroundSlideshow from "@/components/BackgroundSlideshow";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">

      {/* Background Slideshow */}
      <BackgroundSlideshow />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/30 to-black/15" />

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-10 py-6">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/aarambh-logo.jpeg"
            alt="Aarambh Logo"
            width={55}
            height={55}
            className="rounded-xl"
          />

          <div>
            <h1 className="text-2xl font-bold text-white">
              Aarambh
            </h1>

            <p className="text-xs tracking-[0.3em] uppercase text-purple-200">
              Campus Operating System
            </p>
          </div>
        </div>

        <div className="flex gap-4">

  <Link href="/signup">
    <button
      className="
      border border-white/40
      text-white
      px-6 py-2
      rounded-full
      hover:bg-white/20
      transition
      "
    >
      Register
    </button>
  </Link>


  <Link href="/login">
    <button
      className="
      bg-white
      text-purple-700
      px-7 py-2
      rounded-full
      font-semibold
      hover:scale-105
      transition
      "
    >
      Login
    </button>
  </Link>

</div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex min-h-[85vh] items-center justify-center px-6 text-center">

        <div className="max-w-4xl">

          <p className="mb-5 uppercase tracking-[0.35em] text-purple-200">
            SVECW • Women in Technology
          </p>

          <h1 className="text-6xl font-extrabold leading-tight text-white md:text-7xl">
            Your Campus.
            <br />
            Your Growth.
            <br />
            One Platform.
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-200">
            Aarambh connects academics, mentorship, opportunities,
            communities, and student life into one seamless digital ecosystem.
          </p>

          <div className="mt-10 flex justify-center gap-5">
            <button className="rounded-full bg-purple-600 px-10 py-4 text-lg font-semibold text-white transition hover:bg-purple-700">
              Get Started
            </button>

            <button className="rounded-full border border-white/40 px-10 py-4 text-lg text-white transition hover:bg-white/10">
              Learn More
            </button>
          </div>

        </div>

      </section>

    </main>
  );
}