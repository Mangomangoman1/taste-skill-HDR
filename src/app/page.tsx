import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesBento from "@/components/ServicesBento";
import TrustSection from "@/components/TrustSection";
import MailInCTA from "@/components/MailInCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ServicesBento />
      <TrustSection />
      <MailInCTA />
      <Footer />
    </>
  );
}
