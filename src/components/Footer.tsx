import { motion, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin, Twitter, Mail, Sparkles } from "lucide-react";
import { useRef } from "react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  const socialLinks = [
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Mail, href: "mailto:info@divyaltech.com", label: "Email" },
  ];

  const footerLinks = [
    { title: "Services", links: ["Web Development", "Mobile Apps", "CMS Development", "App Integration"] },
    { title: "Company", links: ["About Us", "Careers", "Portfolio", "Blog"] },
    { title: "Support", links: ["Documentation", "Help Center", "Contact", "FAQ"] },
  ];

  return (
    <footer
      ref={footerRef}
      className="relative bg-gradient-to-b from-background to-muted/50 pt-20 pb-10 overflow-hidden"
    >
      {/* 3D Parallax Background */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 -z-10">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              background: `radial-gradient(circle, ${
                i % 2 === 0 ? "hsl(var(--primary))" : "hsl(var(--secondary))"
              } 0%, transparent 70%)`,
              opacity: 0.1,
            }}
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, 180, 360],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 10 + Math.random() * 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      {/* Floating Geometric Shapes */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 border border-primary/20 rounded-2xl"
        animate={{
          rotateX: [0, 360],
          rotateY: [0, 360],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-40 h-40 border border-secondary/20 rounded-full"
        animate={{
          rotateZ: [0, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Sparkle Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 0.5, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        >
          <Sparkles className="w-3 h-3 text-primary" />
        </motion.div>
      ))}

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20, rotateX: 20 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6 }}
              style={{ transformStyle: "preserve-3d" }}
              className="mb-6"
            >
              <h3 className="text-2xl font-bold text-gradient mb-4">
                Divyal Technologies
              </h3>
              <p className="text-muted-foreground leading-tight">
                A True ColdFusion Development Company Which Takes Care Of All Your
                Online Needs. Empowering businesses through innovative technology
                solutions.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.2 }}
              className="flex gap-4"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:glow transition-all group relative overflow-hidden"
                  whileHover={{
                    scale: 1.2,
                    rotate: 360,
                    z: 30,
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <social.icon className="w-5 h-5 group-hover:text-primary transition-colors relative z-10" />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Links Sections */}
          {footerLinks.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20, rotateX: 20 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.1 * index, duration: 0.6 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <h4 className="font-semibold text-lg mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <motion.li
                    key={linkIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: linkIndex * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <a
                      href="#"
                      className="text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2"
                    >
                      <motion.span
                        className="w-0 h-0.5 bg-primary"
                        whileHover={{ width: "1rem" }}
                        transition={{ duration: 0.3 }}
                      />
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          className="pt-8 border-t border-border text-center text-muted-foreground"
        >
          <p>
            © {currentYear} Divyal Technologies Pvt. Ltd. All rights reserved.
          </p>
        </motion.div>
      </div>

      
    </footer>
  );
};
