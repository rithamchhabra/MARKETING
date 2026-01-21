"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import ScrollAnimation from "@/components/ui/ScrollAnimation";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <ScrollAnimation>
        <Stats />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <Services />
      </ScrollAnimation>
      <ScrollAnimation delay={0.1}>
        <Testimonials />
      </ScrollAnimation>
      <ScrollAnimation>
        <ContactCTA />
      </ScrollAnimation>
      <Footer />
    </main>
  );
}
