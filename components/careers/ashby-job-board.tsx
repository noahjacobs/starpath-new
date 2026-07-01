"use client";

import { useEffect } from "react";

const ASHBY_EMBED_SRC = "https://jobs.ashbyhq.com/starpath.space/embed?version=2";

// Must exactly match an entry in Ashby Admin → Job Boards → Embedding →
// Allowed Custom CSS URLs, or the board falls back to Ashby's default theme.
const CUSTOM_CSS_URL = "https://starpath.space/ashby-embed.css";

type AshbyGlobal = {
  isInitialized?: boolean;
  settings?: Record<string, unknown>;
  iFrame?: () => { load: () => void };
};

type AshbyWindow = Window & { __Ashby?: AshbyGlobal };

export default function AshbyJobBoard() {
  useEffect(() => {
    const w = window as AshbyWindow;

    // Client-side route re-entry: the embed script is already loaded, so
    // just ask it to (re)mount the iframe into the fresh container.
    if (w.__Ashby?.isInitialized) {
      w.__Ashby.iFrame?.().load();
      return;
    }

    // Settings must exist on window before the embed script executes —
    // it reads window.__Ashby.settings at parse time.
    w.__Ashby = {
      settings: {
        customCssUrl: CUSTOM_CSS_URL,
      },
    };

    if (!document.querySelector(`script[src="${ASHBY_EMBED_SRC}"]`)) {
      const script = document.createElement("script");
      script.src = ASHBY_EMBED_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return <div id="ashby_embed" className="min-h-[60vh] w-full" />;
}
