import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import techColdFusion from "@/assets/tech-coldfusion.png";
import techJavaScript from "@/assets/tech-javascript.png";
import techReact from "@/assets/tech-react.png";
import techNodeJS from "@/assets/tech-nodejs.png";
import techDatabase from "@/assets/tech-database.png";
import techAWS from "@/assets/tech-aws.png";
import techMobile from "@/assets/tech-mobile.png";
import techAI from "@/assets/tech-ai.png";

const technologies = [
  { image: techColdFusion, title: "ColdFusion", description: "Enterprise web applications" },
  { image: techJavaScript, title: "JavaScript", description: "Modern web development" },
  { image: techReact, title: "React & Vue", description: "Frontend frameworks" },
  { image: techNodeJS, title: "Node.js", description: "Backend services" },
  { image: techDatabase, title: "SQL & NoSQL", description: "Database solutions" },
  { image: techAWS, title: "AWS & Azure", description: "Cloud platforms" },
  { image: techMobile, title: "iOS & Android", description: "Mobile development" },
  { image: techAI, title: "AI & ML", description: "Artificial intelligence" },
];

export const Technologies = () => {
  return (
    <section id="technologies" className="py-12 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-64 h-64 rounded-full bg-primary/5 blur-3xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold mb-2 block">Tech Stack</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Technologies</span> <span className="text-[#9b9b9a]">We Master</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Cutting-edge tools and frameworks to build powerful solutions
          </p>
        </motion.div>

        {/* First Row - Slide from Left */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-4 md:mb-6">
          {technologies.slice(0, 4).map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{
                y: -8,
                transition: { duration: 0.5 },
              }}
            >
              <Card className="glass-card p-4 md:p-6 h-full border-2 border-primary/10 hover:border-primary/30 transition-all duration-500 group relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                />

                {/* Image with floating + hover spring */}
                <motion.img
                  src={tech.image}
                  alt={tech.title}
                  className="w-12 h-12 md:w-16 md:h-16 object-contain mb-3 md:mb-4 relative z-10 mx-auto"
                  whileHover={{
                    scale: 1.15,
                    y: -5,
                    transition: { type: "spring", stiffness: 300, damping: 15 },
                  }}
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                    filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.2))",
                  }}
                />

                <h3 className="text-base md:text-lg font-bold mb-1 md:mb-2 group-hover:text-primary transition-colors relative z-10 text-center">
                  {tech.title}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed relative z-10 text-center">
                  {tech.description}
                </p>

                {/* Floating particles */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-primary/40 rounded-full"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [0, -20, 0],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2 + Math.random(),
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                    />
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Second Row - Slide from Right */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {technologies.slice(4, 8).map((tech, index) => (
            <motion.div
              key={index + 4}
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{
                y: -8,
                transition: { duration: 0.5 },
              }}
            >
              <Card className="glass-card p-4 md:p-6 h-full border-2 border-primary/10 hover:border-primary/30 transition-all duration-500 group relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                />

                <motion.img
                  src={tech.image}
                  alt={tech.title}
                  className="w-12 h-12 md:w-16 md:h-16 object-contain mb-3 md:mb-4 relative z-10 mx-auto"
                  whileHover={{
                    scale: 1.15,
                    y: -5,
                    transition: { type: "spring", stiffness: 300, damping: 15 },
                  }}
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                    filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.2))",
                  }}
                />

                <h3 className="text-base md:text-lg font-bold mb-1 md:mb-2 group-hover:text-primary transition-colors relative z-10 text-center">
                  {tech.title}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed relative z-10 text-center">
                  {tech.description}
                </p>

                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-primary/40 rounded-full"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [0, -20, 0],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2 + Math.random(),
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                    />
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Parallax floating elements */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 border-2 border-primary/20 rounded-full"
          animate={{
            y: [0, -30, 0],
            rotate: 360,
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-16 h-16 border-2 border-secondary/20 rounded-lg"
          animate={{
            y: [0, 30, 0],
            rotate: -360,
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>
    </section>
  );
};
