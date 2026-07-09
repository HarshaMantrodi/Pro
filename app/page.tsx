import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ClientLogos from "@/components/ClientLogos";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import WhyProvard from "@/components/WhyProvard";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import TechStack from "@/components/TechStack";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <main id="home">
      <Navbar />
      <Hero />
      <ClientLogos />
      <Stats />
      <Services />
      <WhyProvard />
      <Projects />
      <Process />
      <TechStack />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
