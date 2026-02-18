import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Brands from "@/components/sections/Brands";
import Products from "@/components/sections/Products";
import About from "@/components/sections/About";
import Showroom from "@/components/sections/Showroom";
import Contact from "@/components/sections/Contact";
import Preloader from "@/components/ui/Preloader";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-warm-white">
      <Preloader />
      <Navbar />
      <Hero />
      <Brands />
      <Products />
      <About />
      <Showroom />
      <Contact />
      <Footer />
    </main>
  );
}
