import { motion } from "framer-motion";
import { TreePine } from "lucide-react";

const navItems = ["Home", "Services", "About"];

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/50"
    >
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <TreePine className="h-6 w-6 text-primary" />
          <span className="font-display text-lg font-bold tracking-wider text-foreground">
            AEROVIGIL
          </span>
        </div>

        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="font-body text-sm text-muted-foreground transition-colors duration-300 hover:text-primary"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <button className="btn-glow rounded-lg bg-primary px-5 py-2 font-display text-xs font-semibold tracking-wider text-primary-foreground transition-all duration-300 hover:scale-105">
          GET STARTED
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
