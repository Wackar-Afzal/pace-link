import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "PACE LINK DISPATCH - Professional Truck Dispatch Services USA | Affordable Rates",
  description: "PACE LINK DISPATCH provides expert truck dispatch services for all major trucks across USA. Affordable pricing, premium rates, fast load matching, expert negotiations, 24/7 support, and comprehensive IT services. No long-term contracts.",
  openGraph: {
    title: "PACE LINK DISPATCH - Professional Truck Dispatch Services USA",
    description: "Expert truck dispatch services with affordable rates and premium service. Fast load matching, expert negotiations, 24/7 support, and IT services included.",
    url: "https://www.pacelinkdispatch.com",
    type: "website",
  },
  twitter: {
    title: "PACE LINK DISPATCH - Professional Truck Dispatch",
    description: "Professional truck dispatch with affordable rates and premium service. Fast load matching, expert negotiations, 24/7 support.",
  },
};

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

