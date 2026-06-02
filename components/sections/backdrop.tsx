"use client";

import Script from "next/script";
import { useEffect } from "react";
import { motion } from "framer-motion";

const UNICORN_JSON = "/unicorn/alcove-hero.json";

type UnicornGlobal = { init: () => void; isInitialized?: boolean };

export default function Backdrop() {
  // Re-init on mount in case the Script's onLoad fired before the canvas node
  // was attached (strict-mode double-mount, route re-entry, etc.). init() is
  // idempotent.
  useEffect(() => {
    const tryInit = () => {
      const w = window as unknown as { UnicornStudio?: UnicornGlobal };
      if (w.UnicornStudio?.init) {
        w.UnicornStudio.init();
        return true;
      }
      return false;
    };
    if (tryInit()) return;
    const interval = window.setInterval(() => {
      if (tryInit()) window.clearInterval(interval);
    }, 200);
    const timeout = window.setTimeout(() => window.clearInterval(interval), 8000);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-black">
      <Script
        src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.34/dist/unicornStudio.umd.js"
        strategy="afterInteractive"
        onLoad={() => {
          const w = window as unknown as { UnicornStudio?: UnicornGlobal };
          if (w.UnicornStudio && !w.UnicornStudio.isInitialized) {
            w.UnicornStudio.init();
            w.UnicornStudio.isInitialized = true;
          }
        }}
      />

      {/* Unicorn Studio WebGL scene — fades up from black on load */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.2, ease: "easeOut" as const, delay: 0.2 }}
        className="absolute inset-0"
      >
        <div
          className="h-full w-full"
          data-us-dpi="1.5"
          data-us-project-src={UNICORN_JSON}
          data-us-scale="1"
          data-us-production="true"
        />
      </motion.div>

      {/* Edge vignette — keeps the wordmark and footer legible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 40%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </div>
  );
}
