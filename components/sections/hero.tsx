"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex flex-1 flex-col items-center justify-center px-6">
      {/* Ambient white glow backdrop */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[500px] w-[700px] max-w-[120vw] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(49,112,229,0.30) 0%, rgba(49,112,229,0.10) 35%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />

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
