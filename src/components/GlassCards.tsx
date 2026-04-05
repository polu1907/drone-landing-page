import { motion } from "framer-motion";
import { Cloud, Droplets, Wind, Flame, Volume2, Radar } from "lucide-react";

const weatherData = [
  { icon: Cloud, label: "Temperature", value: "24°C", sub: "Stable" },
  { icon: Droplets, label: "Humidity", value: "68%", sub: "Normal" },
  { icon: Wind, label: "Wind", value: "12 km/h", sub: "NW" },
];

const sensorData = [
  { icon: Flame, label: "Smoke Detection", value: "Clear", status: "ok" },
  { icon: Volume2, label: "Sound Alert", value: "Normal", status: "ok" },
  { icon: Radar, label: "Distance", value: "340m", status: "ok" },
];

const cardVariants = {
  hidden: { opacity: 0, x: 60 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.8 + i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const GlassCards = () => {
  return (
    <div className="flex flex-col gap-4 w-full max-w-xs">
      {/* Weather Card */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        className="glass-card rounded-xl p-5"
      >
        <h3 className="font-display text-xs tracking-widest text-primary mb-4">
          WEATHER DATA
        </h3>
        <div className="space-y-3">
          {weatherData.map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <item.icon className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">{item.label}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold text-foreground">{item.value}</span>
                <span className="ml-2 text-xs text-muted-foreground">{item.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Sensor Card */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        className="glass-card rounded-xl p-5"
      >
        <h3 className="font-display text-xs tracking-widest text-primary mb-4">
          SENSOR STATUS
        </h3>
        <div className="space-y-3">
          {sensorData.map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <item.icon className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-foreground">{item.value}</span>
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default GlassCards;
