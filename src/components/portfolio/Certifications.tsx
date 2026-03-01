import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certifications = [
  { title: "Python from Beginner to Master", platform: "Udemy", year: "2023" },
  { title: "CSS Crash Course for Beginners", platform: "Udemy", year: "2023" },
  { title: "Mastering DSA using C and C++", platform: "Udemy", year: "2024" },
  { title: "JAVA Programming – Beginner to Master", platform: "Udemy", year: "2024" },
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-muted-foreground text-center mb-16 max-w-md mx-auto">
            Courses and credentials I've completed
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card rounded-xl p-5 flex items-start gap-4 hover:shadow-lg transition-all hover:-translate-y-0.5"
            >
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center text-primary-foreground shrink-0">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium text-foreground text-sm">{cert.title}</p>
                <p className="text-xs text-muted-foreground">{cert.platform} · {cert.year}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
