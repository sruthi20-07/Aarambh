import Image from "next/image";

interface HeroCardProps {
  profile: {
    fullName?: string;
  };
}

export function HeroCard({ profile }: HeroCardProps) {
  const firstName =
    profile?.fullName?.split(" ")[0] || "Student";

  return (
    <div
      className="
        bg-white
        rounded-3xl
        shadow-sm
        border
        border-stone-200
        p-8
        flex
        items-center
        justify-between
        overflow-hidden
        min-h-[320px]
      "
    >
      {/* Left Content */}

      <div className="max-w-lg">

        <p className="text-purple-600 font-semibold">
          Welcome Back 👋
        </p>

        <h1 className="mt-3 text-4xl font-bold text-stone-900 leading-tight">
          Good Morning,
          <br />
          {firstName}
        </h1>

        <p className="mt-5 text-stone-500 leading-7">
          Everything you need for your campus journey,
          all in one beautiful workspace.
        </p>

        <button
          className="
            mt-8
            rounded-xl
            bg-purple-600
            px-6
            py-3
            text-white
            font-semibold
            hover:bg-purple-700
            transition
          "
        >
          Explore Campus
        </button>

      </div>

      {/* Illustration */}

      <div className="hidden lg:block">

        <Image
          src="/dashboard-hero.png"
          alt="Dashboard Illustration"
          width={420}
          height={320}
          priority
          className="object-contain"
        />

      </div>

    </div>
  );
}