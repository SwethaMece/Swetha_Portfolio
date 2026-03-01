import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Briefcase } from "lucide-react";
import profileImage from "../../../WhatsApp Image 2026-03-01 at 9.20.20 PM.jpeg";

const strengths = ["Adaptability", "Communication", "Teamwork", "Proactive Learner", "Detail-Oriented", "Self-Motivated"];

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground text-center mb-16 max-w-md mx-auto">
            Get to know me a little better
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl gradient-bg p-1">
              <img
                src={profileImage}
                alt="Swetha profile"
                className="w-full h-full rounded-2xl object-cover bg-background"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-muted-foreground leading-relaxed">
              I'm a third-year Electronics and Communication Engineering student at{" "}
              <span className="text-foreground font-medium">Sri Eshwar College of Engineering</span> with a strong academic record.
              I'm passionate about technology and love building solutions that make a real impact.
            </p>

            {/* Education */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-foreground">Education</p>
              <div className="flex items-start gap-3 text-sm">
                <GraduationCap className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Sri Eshwar College of Engineering</p>
                  <p className="text-muted-foreground">B.E. in ECE · CGPA: 8.1 · 2023–2027</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <GraduationCap className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Akshaya Academy Matric Hr. Sec. School</p>
                  <p className="text-muted-foreground">12th Grade · 84% · 2022–2023</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <GraduationCap className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Akshaya Academy Matric Hr. Sec. School</p>
                  <p className="text-muted-foreground">10th Grade · 100% · 2020–2021</p>
                </div>
              </div>
            </div>

            {/* Work Experience */}
            <div className="flex items-start gap-3 text-sm">
              <Briefcase className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Intern – NEXUSINFO</p>
                <p className="text-muted-foreground">
                  1-month internship learning HTML, CSS & JavaScript. Built responsive, interactive web pages and strengthened front-end development skills.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-sm font-medium text-foreground mb-3">Key Strengths</p>
              <div className="flex flex-wrap gap-2">
                {strengths.map((s) => (
                  <Badge key={s} variant="secondary" className="text-xs px-3 py-1">
                    {s}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
