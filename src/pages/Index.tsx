import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { History } from "@/components/History";
import { HowWeWork } from "@/components/HowWeWork";
import { Technologies } from "@/components/Technologies";
import { Services } from "@/components/Services";
import { Portfolio } from "@/components/Portfolio";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ChatBox } from "@/components/ChatBox";
import { BackToTop } from "@/components/BackToTop";
import { MouseClickEffect } from "@/components/MouseClickEffect";

const Index = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <Hero />
      <Features />
      <History />
      <HowWeWork />
      <Technologies />
      <Services />
      <Portfolio />
      <Testimonials />
      <Contact />
      <Footer />
      <ChatBox />
      <BackToTop />
      <MouseClickEffect />
    </div>
  );
};

export default Index;
