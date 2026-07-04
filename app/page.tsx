import Header from "@/components/Header";
import Hero from "@/components/Hero";
import QuoteSection from "@/components/QuoteSection";
import WhyUs from "@/components/WhyUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <QuoteSection />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
