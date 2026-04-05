import { motion } from "framer-motion";
import DroneScene from "./DroneScene";
import GlassCards from "./GlassCards";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute min-w-full min-h-full object-cover"
        >
          <source src="/234735_tiny.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Light overlay for text readability */}
      <div className="absolute inset-0 z-[1] bg-black/40" />

      <div className="container relative z-10 mx-auto flex flex-col lg:flex-row items-center gap-8 px-6">
        {/* Left Content */}
        <div className="flex-1 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="font-display text-xs tracking-[0.3em] text-primary mb-3">
              NEXT-GEN AERIAL INTELLIGENCE
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              <span className="text-gradient-hero">SMART FOREST</span>
              <br />
              <span className="text-foreground">SURVEILLANCE</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-md text-base text-muted-foreground leading-relaxed"
          >
            AI-powered drone for wildlife protection and disaster monitoring.
            Real-time analytics from the canopy to the forest floor.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex gap-4"
          >
            <button className="btn-glow rounded-lg bg-primary px-8 py-3 font-display text-sm font-semibold tracking-wider text-primary-foreground transition-all duration-300 hover:scale-105">
              GET STARTED
            </button>
            <button className="rounded-lg border border-border px-8 py-3 font-display text-sm font-semibold tracking-wider text-foreground transition-all duration-300 hover:border-primary hover:text-primary">
              LEARN MORE
            </button>
          </motion.div>
        </div>

        {/* Center - 3D Drone */}
        <div className="flex-1 h-[350px] sm:h-[450px] lg:h-[500px] w-full">
          <DroneScene />
        </div>

        {/* Right - Cards */}
        <div className="flex-shrink-0 hidden lg:flex">
          <GlassCards />
        </div>
      </div>

      {/* Mobile cards */}
      <div className="container mx-auto px-6 pb-12 lg:hidden relative z-10">
        <div className="flex gap-4 overflow-x-auto">
          <GlassCards />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
