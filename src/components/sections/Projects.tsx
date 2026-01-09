import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { resumeData } from '@/data/resume';
import { ExternalLink, Github, ChevronRight } from 'lucide-react';

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-primary/3 rounded-full blur-3xl" />

      <div className="container mx-auto px-6" ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase">
            Featured Work
          </span>
          <h2 className="section-heading mt-4">
            Personal <span className="text-primary neon-glow">Projects</span>
          </h2>
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {resumeData.projects.map((project, index) => (
            <motion.div
              key={project.name}
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              onMouseEnter={() => setHoveredProject(project.name)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <motion.div
                className="glass-card p-8 h-full relative overflow-hidden"
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
                style={{
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Project header */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <motion.h3
                      className="text-2xl font-display font-bold mb-2 transition-colors duration-300"
                      style={{
                        color: hoveredProject === project.name ? 'hsl(173 58% 56%)' : 'hsl(216 20% 92%)',
                      }}
                    >
                      {project.name}
                    </motion.h3>
                    <p className="text-muted-foreground">{project.description}</p>
                  </div>
                  
                  {/* Links */}
                  <div className="flex gap-2">
                    <motion.a
                      href={project.link}
                      className="p-2 rounded-lg border border-primary/30 text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink size={18} />
                    </motion.a>
                    <motion.a
                      href={project.link}
                      className="p-2 rounded-lg border border-primary/30 text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github size={18} />
                    </motion.a>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">
                    Key Features
                  </h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, fIndex) => (
                      <motion.li
                        key={fIndex}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.4 + fIndex * 0.1 }}
                      >
                        <ChevronRight className="w-4 h-4 text-primary" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Tech stack */}
                <div>
                  <h4 className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <motion.span
                        key={tech}
                        className="px-3 py-1 text-xs rounded-full bg-muted text-foreground border border-border hover:border-primary/50 transition-colors"
                        whileHover={{ scale: 1.05 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Hover glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  animate={{
                    boxShadow: hoveredProject === project.name
                      ? '0 0 60px hsl(173 58% 56% / 0.15), inset 0 0 60px hsl(173 58% 56% / 0.03)'
                      : '0 0 0px transparent',
                  }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-20 h-20 bg-primary/10 rotate-45" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
