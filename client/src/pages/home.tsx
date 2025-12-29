import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { DataGrid } from "@/components/sections/data-grid";
import { AppShowcase } from "@/components/sections/app-showcase";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-black selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <DataGrid />
        <AppShowcase />
      </main>
      <Footer />
    </div>
  );
}
