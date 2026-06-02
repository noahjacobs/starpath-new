"use client";

import { motion } from "framer-motion";

const socials = [
  {
    label: "Email",
    href: "mailto:hello@starpath.space",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/StarpathSpace",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-[16px] w-[16px]">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/starpathspace/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-[17px] w-[17px]">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" as const, delay: 0.4 }}
      className="relative z-10 px-6 pb-8 pt-4"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-5">
        <div className="flex items-center gap-6 text-white/50">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="transition-colors duration-300 hover:text-[#4a8af0]"
            >
              {s.icon}
            </a>
          ))}
        </div>
        <p className="text-center text-[11px] leading-relaxed tracking-wide text-white/35 md:text-xs">
          © Starpath Robotics. All Rights Reserved.
          <span className="mx-1.5 hidden text-white/20 sm:inline">·</span>
          <br className="sm:hidden" />
          13030 Cerise Ave. Hawthorne, CA 90250
        </p>
      </div>
    </motion.footer>
  );
}
