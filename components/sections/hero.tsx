"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex flex-1 flex-col items-center justify-center px-6">
      {/* Starpath wordmark */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" as const }}
        className="relative z-10 w-full max-w-xs px-6 md:max-w-sm"
      >
        <Image
          src="/brand/starpath-logo.png"
          alt="Starpath"
          width={2927}
          height={218}
          priority
          className="h-auto w-full"
        />
      </motion.div>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" as const, delay: 0.2 }}
        className="relative z-10 mt-6 text-center text-lg font-light text-white/60 md:text-2xl"
      >
        Coming Soon
      </motion.p>
    </section>
  );
}
