import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { resumeData } from '@/data/resume';
import { Mail, Phone, Github, Linkedin, Download, Send } from 'lucide-react';

export const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactLinks = [
    { icon: Mail, label: 'Email', value: resumeData.email, href: `mailto:${resumeData.email}` },
    { icon: Phone, label: 'Phone', value: resumeData.phone, href: `tel:${resumeData.phone}` },
    { icon: Github, label: 'GitHub', value: 'seemantkamlapuri', href: resumeData.github },
    { icon: Linkedin, label: 'LinkedIn', value: 'seemantkamlapuri', href: resumeData.linkedin },
  ];

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6" ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary text-sm font-medium tracking-widest uppercase">
            Get In Touch
          </span>
          <h2 className="section-heading mt-4">
            Let's Build <span className="text-primary neon-glow">Together</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Contact card */}
          <motion.div
            className="glass-card p-8 md:p-12"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Contact links */}
              <div className="space-y-6">
                <h3 className="text-xl font-display font-bold mb-6">Contact Info</h3>

                {contactLinks.map((link, index) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 border border-border hover:border-primary/50 transition-all duration-300 group"
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    whileHover={{ x: 10 }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <link.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{link.label}</p>
                      <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                        {link.value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* CTA section */}
              <div className="flex flex-col justify-center items-center text-center">
                <motion.div
                  className="mb-8"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5, type: "spring" }}
                >
                  <div className="w-32 h-32 rounded-full bg-primary/20 border-2 border-primary/40 p-1 mx-auto mb-6">
                    <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                      <span className="text-5xl">👋</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-display font-bold mb-2">Ready to connect?</h3>
                  <p className="text-muted-foreground text-sm">
                    Drop me a message and let's create something amazing!
                  </p>
                </motion.div>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row gap-4 w-full relative z-20">
                  {/* Send Email */}
                  <motion.button
                    type="button"
                    onClick={() => {
                      window.location.href = `mailto:${resumeData.email}`;
                    }}
                    className="btn-primary flex items-center justify-center gap-2 w-full"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Send size={18} />
                    Send Email
                  </motion.button>

                  {/* Download CV */}
                  <motion.a
                    href="/Seemant_Kamlapuri.pdf"
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline flex items-center justify-center gap-2 w-full"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Download size={18} />
                    Download CV
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Footer */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
          >
            <p className="text-muted-foreground text-sm">
              Designed & Built with ❤️ by{' '}
              <span className="text-primary font-medium">{resumeData.name}</span>
            </p>
            <p className="text-muted-foreground/50 text-xs mt-2">
              © {new Date().getFullYear()} All Rights Reserved
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
