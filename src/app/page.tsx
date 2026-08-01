import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Advantages from "@/components/sections/Advantages";
import AssistantsCatalog from "@/components/sections/AssistantsCatalog";
import HowItWorks from "@/components/sections/HowItWorks";
import WhyUs from "@/components/sections/WhyUs";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import CtaSection from "@/components/sections/CtaSection";
import FloatingSupport from "@/components/ui/FloatingSupport";
import FloatingAdminButton from "@/components/ui/FloatingAdminButton";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Advantages />
        <AssistantsCatalog />
        <HowItWorks />
        <WhyUs />
        <Testimonials />
        <Faq />
        <CtaSection />
      </main>
      <Footer />
      <FloatingSupport />
      <FloatingAdminButton />
    </>
  );
}
