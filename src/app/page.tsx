import Hero from "../components/section/Hero";
import ProductsSection from "../components/section/ProductsSection";



export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-apex-black via-zinc-800 to-black">
      <Hero />
      <ProductsSection />
    </main>

  );
}
