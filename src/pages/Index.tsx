import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Fireflies from "@/components/Fireflies";

const Index = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <Fireflies />
      <Navbar />
      <HeroSection />
    </div>
  );
};

export default Index;
