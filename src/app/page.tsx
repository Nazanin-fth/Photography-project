import AboutSection from "@/components/home/about-section";
import ContactSection from "@/components/home/contact-section";
import GallerySection from "@/components/home/gallery-section";
import Hero from "@/components/home/hero";

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Hero />
      <AboutSection />
      <GallerySection />
      <ContactSection />
    </main>
  );
}