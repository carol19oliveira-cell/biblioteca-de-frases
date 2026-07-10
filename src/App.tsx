import { useState } from "react";
import Hero from "./components/Hero";
import WhatYouGet from "./components/WhatYouGet";
import WhyChoose from "./components/WhyChoose";
import DemoCarousel from "./components/DemoCarousel";
import Bonus from "./components/Bonus";
import OfferSection from "./components/OfferSection";
import Testimonials from "./components/Testimonials";
import Warranty from "./components/Warranty";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import SocialProof from "./components/SocialProof";
import CheckoutModal from "./components/CheckoutModal";

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const currentPrice = "R$ 37,00";

  return (
    <div id="sales-page-app" className="relative min-h-screen bg-[#08080a] text-zinc-100 overflow-x-hidden selection:bg-gold-400 selection:text-zinc-950">
      
      {/* Decorative ambient background grid covering the whole page */}
      <div className="absolute inset-0 bg-premium-grid pointer-events-none opacity-40" />

      {/* Main Page Layout Flow */}
      <main className="relative z-10">
        
        {/* 1. Hero Landing & Video/Audio player mockup */}
        <Hero onOpenCheckout={() => setIsCheckoutOpen(true)} />

        {/* 2. What You Get (Material details) */}
        <WhatYouGet />

        {/* 3. Why Choose This Material (Benefits layout) */}
        <WhyChoose />

        {/* 6. Demonstration Carrousel (Mockups) */}
        <DemoCarousel />

        {/* 4. Bonuses Package presentation */}
        <Bonus onOpenCheckout={() => setIsCheckoutOpen(true)} />

        {/* 5. Urgency Offer Section & Timer */}
        <OfferSection onOpenCheckout={() => setIsCheckoutOpen(true)} price={currentPrice} />

        {/* 7. Student Testimonials (3 cases) */}
        <Testimonials />

        {/* 8. 7-Day Guarantee Seal */}
        <Warranty />

        {/* 9. Interactive FAQ Accordion */}
        <FAQ />

        {/* 10. Boutique Footer */}
        <Footer />

      </main>

      {/* 11. Conversational Buyer Notifications (Social Proof) */}
      <SocialProof />

      {/* 12. Checkout Form Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        price={currentPrice}
      />

    </div>
  );
}
