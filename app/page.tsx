import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import FeaturedNaatsSection from "@/components/home/FeaturedNaatsSection";
import CategoriesSection from "@/components/home/CategoriesSection";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <FeaturedNaatsSection />
      <CategoriesSection />
      <Footer />
    </div>
  );
}