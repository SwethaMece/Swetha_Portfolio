import { motion } from "framer-motion";
import { Code2, Server, Trophy, ExternalLink } from "lucide-react";

const skills = [
  { name: "C / C++", level: 85, category: "Languages" },
  { name: "Java", level: 80, category: "Languages" },
  { name: "Python", level: 75, category: "Languages" },
  { name: "MERN Stack", level: 80, category: "Full-Stack" },
  { name: "HTML / CSS / JS", level: 85, category: "Full-Stack" },
];

const categoryIcons: Record<string, React.ReactNode> = {
  Languages: <Code2 className="h-5 w-5" />,
  "Full-Stack": <Server className="h-5 w-5" />,
};

const codingProfiles = [
  { name: "LeetCode", stat: "400+ problems", detail: "Global Rank 157,691 · Max Rating 1,330", url: "https://leetcode.com/u/swetha1804/" },
  { name: "CodeChef", stat: "200+ problems", detail: "Max Rating 935", url: "https://www.codechef.com/users/swetham2023ece" },
  { name: "HackerRank", stat: "3 ⭐ in SQL", detail: "", url: "https://www.hackerrank.com/profile/Swetha_M18" },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted-foreground text-center mb-16 max-w-md mx-auto">
            Technologies and tools I work with
          </p>
        </motion.div>

        {/* Coding Profiles */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {codingProfiles.map((p) => (
            <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="glass-card rounded-2xl px-6 py-5 text-center hover:shadow-lg transition-all hover:-translate-y-0.5 group">
              <div className="flex items-center gap-3">
                <Trophy className="h-7 w-7 text-primary" />
                <div className="text-left">
                  <p className="font-display text-lg font-bold text-foreground flex items-center gap-1.5">
                    {p.name}
                    <ExternalLink className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </p>
                  <p className="text-sm font-semibold gradient-text">{p.stat}</p>
                  {p.detail && <p className="text-xs text-muted-foreground">{p.detail}</p>}
                </div>
              </div>
            </a>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card rounded-xl p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-primary">{categoryIcons[skill.category]}</span>
                  <span className="font-medium text-foreground">{skill.name}</span>
                </div>
                <span className="text-xs text-muted-foreground">{skill.category}</span>
              </div>
              <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                  className="h-full rounded-full gradient-bg"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

