import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { resumeData } from '@/data/resume';
import { Trophy, Users, Star, Award, Calendar } from 'lucide-react';

export const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="achievements" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-6" ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase">
            Recognition
          </span>
          <h2 className="section-heading mt-4">
            Achievements & <span className="neon-text">Leadership</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Leadership */}
          <motion.div
            className="glass-card p-8"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
                <Users className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold">{resumeData.leadership.role}</h3>
                <p className="text-primary">{resumeData.leadership.organization}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
              <Calendar size={14} />
              <span>{resumeData.leadership.duration}</span>
              <span className="mx-2">•</span>
              <span>{resumeData.leadership.institution}</span>
            </div>

            {/* Events organized */}
            <div className="space-y-4 mb-6">
              <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                Events Organized
              </h4>
              {resumeData.leadership.events.map((event, index) => (
                <motion.div
                  key={event.name}
                  className="flex justify-between items-center p-4 rounded-xl bg-muted/50 border border-border/50"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <span className="font-medium">{event.name}</span>
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                    {event.participants} participants
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Achievement */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">{resumeData.leadership.achievement}</p>
              </div>
            </div>
          </motion.div>

          {/* Stats & Badges */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Hackathon badge */}
            <div className="glass-card p-6 relative overflow-hidden group">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-pink to-neon-purple flex items-center justify-center">
                  <Trophy className="w-8 h-8 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="text-2xl font-display font-bold neon-text">Top 3</h4>
                  <p className="text-muted-foreground">AI Hackathon Rank</p>
                  <p className="text-sm text-muted-foreground/70 mt-1">24-hour challenge • AI-enhanced frontend architecture</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-neon-pink/10 to-neon-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Client satisfaction */}
            <div className="glass-card p-6 relative overflow-hidden group">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-blue flex items-center justify-center">
                  <Star className="w-8 h-8 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="text-2xl font-display font-bold neon-text">4/5</h4>
                  <p className="text-muted-foreground">Client Satisfaction Rating</p>
                  <p className="text-sm text-muted-foreground/70 mt-1">Delivered high-priority projects 2 weeks ahead of schedule</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/10 to-neon-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Features delivered */}
            <div className="glass-card p-6 relative overflow-hidden group">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center">
                  <span className="text-2xl">🚀</span>
                </div>
                <div>
                  <h4 className="text-2xl font-display font-bold neon-text">20+</h4>
                  <p className="text-muted-foreground">Features Delivered</p>
                  <p className="text-sm text-muted-foreground/70 mt-1">Major feature rollouts aligned with client requirements</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/10 to-neon-pink/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
