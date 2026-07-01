import type { Metadata } from "next";
import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import AshbyJobBoard from "@/components/careers/ashby-job-board";

export const metadata: Metadata = {
  title: "Careers — Starpath",
  description:
    "Join Starpath and help build the infrastructure to power humanity in space.",
  openGraph: {
    title: "Careers — Starpath",
    description:
      "Join Starpath and help build the infrastructure to power humanity in space.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers — Starpath",
    description:
      "Join Starpath and help build the infrastructure to power humanity in space.",
  },
};

export default function CareersPage() {
  return (
    <main className="relative flex min-h-[100svh] flex-col">
      {/* Fixed dark backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-black" />

      <Navbar />

      <section className="relative z-10 mx-auto w-full max-w-4xl px-6 pt-32 pb-10 md:pt-40">
        <h1 className="font-michroma text-3xl tracking-wide text-white md:text-4xl">
          Careers
        </h1>
        <p className="mt-4 max-w-2xl text-base font-light text-white/60 md:text-lg">
          Help build the infrastructure to power humanity in space.
        </p>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-4xl flex-1 px-6 pb-24">
        <AshbyJobBoard />
      </section>

      <Footer />
    </main>
  );
}
