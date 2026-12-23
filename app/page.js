import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HorizontalStory from "@/components/HorizontalStory";

import LatestProjects from "@/components/LatestProjects";
import Reels from "@/components/Reels";
import Lifestyle from "@/components/Lifestyle";
import AvailableUnits from "@/components/AvailableUnits";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HorizontalStory />
        
        <LatestProjects />
        <Reels />
        <AvailableUnits />
        <Lifestyle />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
