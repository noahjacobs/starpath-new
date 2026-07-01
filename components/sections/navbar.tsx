"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const glassButton = {
  border: "1px solid rgba(255,255,255,0.14)",
  background: "rgba(255,255,255,0.07)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
} as const;

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" as const }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3 md:px-10"
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      <Link href="/" aria-label="Starpath home">
        <Image
          src="/brand/starpath-symbol.png"
          alt="Starpath"
          width={28}
          height={28}
          priority
          className="h-7 w-auto"
        />
      </Link>

      <div className="flex items-center gap-3">
        <Link
          href="/careers"
          className="flex h-10 items-center rounded-full px-6 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-white/10"
          style={glassButton}
        >
          Careers
        </Link>
        <a
          href="https://starlight.space"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 items-center rounded-full px-6 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-white/10"
          style={glassButton}
        >
          Starlight
        </a>
      </div>
    </motion.nav>
  );
}
