import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustSection from "@/components/TrustSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import InteractiveShowcase from "@/components/InteractiveShowcase";
import BrandStory from "@/components/BrandStory";
import FarmToTable from "@/components/FarmToTable";
import QualitySection from "@/components/QualitySection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home(){
  return (
    <>
      <Navbar/>
      <main>
        <Hero/>
        <TrustSection/>
        <FeaturedProducts/>
        <InteractiveShowcase/>
        <BrandStory/>
        <FarmToTable/>
        <QualitySection/>
        <CTA/>
      </main>
      <Footer/>
    </>
  )
}
