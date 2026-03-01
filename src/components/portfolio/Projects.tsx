import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, BookOpen, Eye, Stethoscope, Github } from "lucide-react";

const projects = [
  {
    title: "EduBuddy",
    date: "April 2025",
    description:
      "A MERN-based smart guidance platform that provides personalized course, exam, and career recommendations to help students plan their academic future easily.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
    icon: <BookOpen className="h-6 w-6" />,
    github: "https://github.com/SwethaMece/EduBuddy",
  },
  {
    title: "CorneaSense",
    date: "November 2025",
    description:
      "An IoT-powered eye-health monitoring system that detects dryness, redness, and irritation using sensors and real-time data analysis for early care and comfort.",
    tags: ["React.js", "Node.js", "Express.js", "ESP8266", "IoT Sensors"],
    icon: <Stethoscope className="h-6 w-6" />,
    github: "https://github.com/SwethaMece/CorneaSense",
  },
  {
    title: "AquaVision",
    date: "October 2024",
    description:
      "An IoT-based assistive system for visually impaired swimmers that uses ESP8266 sensors and AWS cloud to provide real-time directional feedback for safer swimming.",
    tags: ["React.js", "Node.js", "Express.js", "ESP8266", "IoT Sensors", "AWS"],
    icon: <Eye className="h-6 w-6" />,
    github: "https://github.com/pavankhalyan/Aqua-vision",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-center mb-16 max-w-md mx-auto">
            Some things I've built
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group glass-card rounded-2xl p-6 md:p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-primary-foreground">
                  {project.icon}
                </div>
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Github className="h-5 w-5" />
                </a>
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-1 flex items-center gap-2">
                {project.title}
                <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-xs text-muted-foreground mb-3">{project.date}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
