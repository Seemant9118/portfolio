import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { resumeData } from '@/data/resume';

const skillCategories = [
  { key: 'languages', label: 'Languages', color: 'from-neon-cyan to-neon-blue' },
  { key: 'frameworks', label: 'Frameworks & Tech', color: 'from-neon-purple to-neon-pink' },
  { key: 'tools', label: 'Developer Tools', color: 'from-neon-pink to-neon-cyan' },
] as const;

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState<typeof skillCategories[number]['key']>('frameworks');

  const skills = resumeData.skills[activeCategory];

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6" ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase">
            Tech Stack
          </span>
          <h2 className="section-heading mt-4">
            Skills & <span className="neon-text">Technologies</span>
          </h2>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {skillCategories.map((category) => (
            <motion.button
              key={category.key}
              onClick={() => setActiveCategory(category.key)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.key
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills cloud */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {skills.map((skill, index) => {
            const category = skillCategories.find(c => c.key === activeCategory);
            
            return (
              <motion.div
                key={skill}
                className="group relative"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                  type: "spring",
                  stiffness: 200,
                }}
                whileHover={{ scale: 1.1, y: -5 }}
              >
                <div className={`skill-orb px-6 py-4 cursor-default`}>
                  <span className="text-foreground font-medium relative z-10">{skill}</span>
                  
                  {/* Hover glow */}
                  <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${category?.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-md`} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* 3D Skill visualization hint */}
        <motion.div
          className="mt-20 flex justify-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="relative w-64 h-64">
            {/* Orbiting rings */}
            <div className="absolute inset-0 rounded-full border border-primary/20 animate-spin-slow" />
            <div className="absolute inset-4 rounded-full border border-secondary/20 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '25s' }} />
            <div className="absolute inset-8 rounded-full border border-accent/20 animate-spin-slow" style={{ animationDuration: '30s' }} />
            
            {/* Center glow */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple opacity-50 blur-xl animate-glow-pulse" />
              <div className="absolute w-16 h-16 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
                <span className="text-2xl">⚡</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
