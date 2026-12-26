import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import InteractiveExplorer from "@/components/InteractiveExplorer";
import BrandStorySection from "@/components/BrandStorySection";
import CollectionSection from "@/components/CollectionSection";
import NotesSection from "@/components/NotesSection";
import ShowcaseSection from "@/components/ShowcaseSection";
import ProductDetailModal from "@/components/ProductDetailModal";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />
      <main className="relative bg-[#050505]">
        <HeroSection />
        <InteractiveExplorer />
        <BrandStorySection />
        <CollectionSection />
        <NotesSection />
        <ShowcaseSection />
      </main>
      <Footer />
      <ProductDetailModal />
      <CartDrawer />
    </SmoothScroll>
  );
}
