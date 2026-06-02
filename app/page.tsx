import Backdrop from "@/components/sections/backdrop";
import Navbar from "@/components/sections/navbar";
import Hero from "@/components/sections/hero";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <main className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <Backdrop />
      <Navbar />
      <Hero />
      <Footer />
    </main>
  );
}
