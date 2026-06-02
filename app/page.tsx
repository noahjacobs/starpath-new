"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const glassButton = {
  border: "1px solid rgba(255,255,255,0.14)",
  background: "rgba(255,255,255,0.07)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
} as const;

const ease = "easeOut" as const;

export default function Home() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-24">
      {/* Ambient white glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-[28%] z-0 h-[500px] w-[700px] max-w-[120vw] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.05) 35%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Starpath logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="w-full max-w-[260px] md:max-w-[320px]"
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

        {/* Coming Soon */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
          className="mt-10 font-michroma text-sm uppercase tracking-[0.4em] text-white md:text-base"
        >
          Coming Soon
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.3 }}
          className="mt-5 max-w-md text-base font-light leading-relaxed text-white/60 md:text-lg"
        >
          Something new is on the horizon.
        </motion.p>

        {/* Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.4 }}
          className="mt-12 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="https://jobs.ashbyhq.com/starpath.space"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 w-full items-center justify-center rounded-full px-7 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-white/10 sm:w-auto"
            style={glassButton}
          >
            Careers
          </a>
          <a
            href="https://starlight.space"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 w-full items-center justify-center rounded-full px-7 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-white/10 sm:w-auto"
            style={glassButton}
          >
            Starlight
          </a>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease, delay: 0.6 }}
        className="absolute bottom-8 left-0 right-0 px-6"
      >
        <p className="text-center font-michroma text-[10px] tracking-[0.35em] text-white/40 md:text-xs">
          STARPATH · CALIFORNIA
        </p>
      </motion.footer>
    </main>
  );
}
