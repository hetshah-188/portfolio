// =============================================
// Skills Section — Filterable grid
// =============================================
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills } from "../data/resumeData";
import { CheckCircle2 } from "lucide-react";

const CATEGORY_COLORS = {
  "Cloud Platforms": "#9C27B0",
  DevOps: "#0066CC",
  Frontend: "#00BCD4",
  Backend: "#4CAF50",
  "Databases & Analytics": "#D97706",
  "CS Fundamentals": "#5856D6",
};

function CategoryBlock({ category, skillList, isHovered, onHover, onLeave }) {
  const color = CATEGORY_COLORS[category] || "#0066CC";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      style={{
        boxShadow: isHovered 
          ? `0 10px 30px -10px ${color}40, 0 0 20px -5px ${color}20` 
          : 'none',
        borderColor: isHovered ? color : undefined
      }}
      className="bg-white dark:bg-white/5 rounded-3xl p-7 border border-zinc-200 dark:border-zinc-800/50 card-glow transition-all duration-300 relative overflow-hidden"
    >
      {/* Category header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-3.5 h-3.5 rounded-full shadow-sm" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
        <h3 className="font-bold text-dark dark:text-white text-sm uppercase tracking-wider">{category}</h3>
      </div>
      <div className="space-y-4">
        {skillList.map((skill) => (
          <div key={skill} className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-200">
            <CheckCircle2 size={16} color={color} className="shrink-0" />
            {skill}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const categories = Object.entries(skills);
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredCategory, setHoveredCategory] = useState(null);

  return (
    <section id="skills" className="section-padding bg-light-bg dark:bg-dark/50 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/5 dark:bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-primary" />
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Skills</span>
            <div className="w-8 h-0.5 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-dark dark:text-white tracking-tight mb-4">
            My Tech Stack
          </h2>
          <p className="text-zinc-600 dark:text-zinc-300 max-w-xl mx-auto">
            Tools and concepts I’ve used in projects, cloud labs and coursework.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto md:justify-center items-center gap-2 mb-10 pb-2 snap-x snap-mandatory scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {["All", ...Object.keys(skills)].map((cat) => {
            const isActive = activeCategory === cat;
            const color = CATEGORY_COLORS[cat] || "#0066CC";
            
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 active:scale-95 border flex-shrink-0 snap-center
                  ${isActive 
                    ? "text-white shadow-lg" 
                    : "bg-white dark:bg-white/5 border-zinc-200 dark:border-zinc-800/80 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                  }`}
                style={{
                  backgroundColor: isActive ? color : undefined,
                  borderColor: isActive ? color : undefined,
                  boxShadow: isActive ? `0 4px 14px ${color}50` : undefined,
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skill grid */}
        <motion.div 
          layout 
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {categories
              .filter(([cat]) => activeCategory === "All" || activeCategory === cat)
              .map(([cat, list]) => (
                <motion.div
                  key={cat}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <CategoryBlock
                    category={cat}
                    skillList={list}
                    isHovered={hoveredCategory === cat}
                    onHover={() => setHoveredCategory(cat)}
                    onLeave={() => setHoveredCategory(null)}
                  />
                </motion.div>
              ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
