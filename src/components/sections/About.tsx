import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { resumeData } from '@/data/resume';
import { Users, CheckCircle, Trophy, Zap } from 'lucide-react';

const metrics = [
  { icon: Users, value: '500+', label: 'Enterprise Users', color: 'from-neon-cyan to-neon-blue' },
  { icon: CheckCircle, value: '95%', label: 'Test Coverage', color: 'from-neon-purple to-neon-pink' },
  { icon: Trophy, value: 'Top 3', label: 'Hackathon Rank', color: 'from-neon-pink to-neon-cyan' },
  { icon: Zap, value: '35%', label: 'Performance Gain', color: 'from-neon-blue to-neon-purple' },
];

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6" ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className="text-primary text-sm font-medium tracking-widest uppercase"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            About Me
          </motion.span>
          <h2 className="section-heading mt-4">
            Building <span className="neon-text">Digital</span> Experiences
          </h2>
        </motion.div>

        {/* Summary */}
        <motion.div
          className="max-w-3xl mx-auto mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <p className="text-xl text-muted-foreground leading-relaxed text-center">
            {resumeData.summary}
          </p>
        </motion.div>

        {/* Metrics cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              className="glass-card p-8 group"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              {/* Icon with gradient background */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${metric.color} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <metric.icon className="w-full h-full text-primary-foreground" />
              </div>
              
              {/* Value */}
              <motion.h3
                className="text-4xl font-display font-bold mb-2 neon-text"
                initial={{ scale: 0.5 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1, type: "spring" }}
              >
                {metric.value}
              </motion.h3>
              
              {/* Label */}
              <p className="text-muted-foreground">{metric.label}</p>
              
              {/* Glow effect on hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${metric.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
            </motion.div>
          ))}
        </div>

        {/* Education card */}
        <motion.div
          className="mt-16 glass-card p-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center flex-shrink-0">
              <span className="text-2xl font-bold text-primary-foreground">🎓</span>
            </div>
            <div>
              <h4 className="text-xl font-display font-bold mb-1">{resumeData.education.institution}</h4>
              <p className="text-primary mb-2">{resumeData.education.degree}</p>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary">{resumeData.education.gpa}</span>
                <span>{resumeData.education.duration}</span>
                <span>{resumeData.education.location}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
