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

      <section className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-2 pt-20 pb-16 md:px-4 md:pt-20">
        <AshbyJobBoard />
      </section>

      <Footer />
    </main>
  );
}
