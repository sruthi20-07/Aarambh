"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const images = [
  "/campus1.png",
  "/campus2.jpg",
  "/campus3.jpg",
  "/campus4.jpg",
  "/campus5.jpg",
  "/campus6.jpg",
];

export default function BackgroundSlideshow() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 8000); // each image stays for 8 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">

      {/* Images */}
      <AnimatePresence>
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: 3,
            ease: "easeInOut",
          }}
        >
          <Image
            src={images[current]}
            alt="SVECW Campus"
            fill
            priority
            sizes="100vw"
            className="
              object-cover
              object-center
            "
          />
        </motion.div>
      </AnimatePresence>


      {/* Dark overlay */}
      <div
        className="
          absolute
          inset-0
          bg-black/45
        "
      />


      {/* Aarambh brand gradient */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-br
          from-purple-900/40
          via-transparent
          to-indigo-900/30
        "
      />

    </div>
  );
}