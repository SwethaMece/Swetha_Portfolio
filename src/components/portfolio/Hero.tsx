import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 gradient-bg opacity-5" />
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full gradient-bg opacity-10 blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full gradient-bg opacity-10 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm md:text-base font-medium text-primary mb-4 tracking-widest uppercase">
            Hello, I'm
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
            <span className="gradient-text">Swetha M</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
            Electronics & Communication Engineering Student
          </p>
          <p className="text-base text-muted-foreground/70 max-w-xl mx-auto mb-6">
            Passionate about building impactful tech solutions with MERN stack
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground mb-10 flex-wrap">
            <a href="mailto:swethamuruganantham983@gmail.com" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
              <Mail className="h-4 w-4 text-primary" /> swethamuruganantham983@gmail.com
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex justify-center"
        >
          <Button size="lg" onClick={scrollToProjects} className="gradient-bg text-primary-foreground border-0 px-8 text-base hover:opacity-90">
            View My Work
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <ArrowDown className="h-5 w-5 text-muted-foreground animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
