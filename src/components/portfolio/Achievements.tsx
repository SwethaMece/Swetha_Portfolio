import { motion } from "framer-motion";
import { Medal, Award, Zap, Target, Flame } from "lucide-react";

const achievements = [
  {
    icon: <Medal className="h-6 w-6" />,
    title: "Runner-up at Anokha 2024",
    description: "Ideathon event at Amrita Vishwa Vidyapeetham, Coimbatore. Cash prize of ₹8,000.",
    emoji: "🥈",
  },
  {
    icon: <Award className="h-6 w-6" />,
    title: "4th Prize at Samartha 2025",
    description: "MBU University, Tirupati. Won ₹15,000 cash prize for technical excellence.",
    emoji: "🏆",
  },
  {
    icon: <Medal className="h-6 w-6" />,
    title: "Runner-up – SECE Ideathon",
    description: "Secured runner-up at Sri Eshwar College of Engineering with ₹2,500 cash prize.",
    emoji: "🥈",
  },
  {
    icon: <Target className="h-6 w-6" />,
    title: "Top 6 – BluePrint, E-Cell IIT Delhi",
    description: "Reached the top 6 finalists in the prestigious BluePrint event by E-Cell IIT Delhi.",
    emoji: "🎯",
  },
  {
    icon: <Flame className="h-6 w-6" />,
    title: "Nextech Hackathon – KRIYA24",
    description: "Cleared 2 rounds among 200 participants at PSG College of Engineering, Coimbatore.",
    emoji: "🔥",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Active Hackathon Participant",
    description: "Participated in multiple hackathons, strengthening problem-solving and collaboration.",
    emoji: "⚡",
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">
            My <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-muted-foreground text-center mb-16 max-w-md mx-auto">
            Milestones along the way
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-4xl mb-4">{a.emoji}</div>
              <h3 className="font-display text-lg font-bold text-foreground mb-2">{a.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{a.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
