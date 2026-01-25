import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/home/Hero";
import Services from "./components/home/Services";
import Features from "./components/home/Features";
import WorkSmart from "./components/home/WorkSmart";
import BannerPanels from "./components/home/BannerPanels";
import MCPartnership from "./components/home/MCPartnership";
import ReferralPlan from "./components/home/ReferralPlan";
import BusinessSetup from "./components/home/BusinessSetup";
import ITServices from "./components/home/ITServices";
import ContactForm from "./components/home/ContactForm";
import Testimonials from "./components/home/Testimonials";
import FAQ from "./components/home/FAQ";

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Hero />
        <Services />
        <Features />
        <WorkSmart />
        <BannerPanels />
        <MCPartnership />
        <ReferralPlan />
        <BusinessSetup />
        <ITServices />
        <ContactForm />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

