"use client";

import React from "react";
import Image from "next/image";

interface AuthLayoutProps {
  children: React.ReactNode;
  image: string;
}

export default function AuthLayout({
  children,
  image,
}: AuthLayoutProps) {

  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center">


      {/* Single Background Image */}

      <Image
        src={image}
        alt="Campus"
        fill
        priority
        className="
        object-cover
        blur-sm
        scale-105
        "
      />


      {/* Dark Overlay */}

      <div className="
        absolute
        inset-0
        bg-black/50
      "/>



      {/* Content */}

      <div className="
        relative
        z-10
        w-full
        max-w-md
        px-6
      ">

        {children}

      </div>


    </div>
  );
}