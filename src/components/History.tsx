import { motion, useScroll, useTransform } from "framer-motion";
import { Card } from "@/components/ui/card";
import logo from "@/assets/logo.png";
import { useRef } from "react";

export const History = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const logoY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const logoScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);
  const logoRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <section ref={containerRef} className="py-2 relative overflow-hidden">
      {/* Animated Logo Watermark with Parallax */}
      <motion.div
        style={{ y: logoY, scale: logoScale, rotate: logoRotate }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <img 
          src={logo} 
          alt="" 
          className="w-[300px] h-[300px] object-contain opacity-20 mb-10"
          style={{ transform: "scale(-1, -1)" }}
        />
      </motion.div>

      {/* Decorative animated circles */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 right-20 w-64 h-64 rounded-full border-2 border-primary/20"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-20 left-20 w-80 h-80 rounded-full border-2 border-secondary/20"
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-semibold text-lg mb-2 block">Since 2014</span>
          <h2 className="text-2xl md:text-4xl font-bold mb-8 text-gradient">
            Our History
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="glass-card p-6 md:p-12 max-w-5xl mx-auto border-2 border-primary/30 backdrop-blur-xl relative overflow-hidden">
            {/* Animated gradient background */}
            <motion.div
              animate={{
                backgroundPosition: ["0% 0%", "100% 100%"],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10"
              style={{ backgroundSize: "200% 200%" }}
            />
            
            <div className="space-y-5 text-base leading-tight relative z-10">
              <motion.p
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6 }}
                className="text-foreground"
              >
                <strong className="text-primary">Divyal Technologies</strong> is ISO-27001 certified company. 
                Started in 2014 and headquartered at Bhilai, India, We are a global software company 
                providing technology products across a wide range of verticals. We specialize in helping 
                our clients to connect with their customers, sell ideas services.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-muted-foreground"
              >
                We're a team of highly experienced developer in various technology to provide creative 
                and best services to our clients. During these years, we have successfully delivered 
                <strong className="text-primary"> 100+ projects globally</strong> and achieved many milestones.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-muted-foreground"
              >
                All developers have good experience of working in multiple projects and technologies as 
                offshores and for direct clients. Our working hours are flexible as needed to clients.
              </motion.p>
            </div>

            {/* Enhanced decorative elements */}
            <motion.div
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                scale: [1.5, 1, 1.5],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute bottom-0 left-0 w-40 h-40 bg-secondary/10 rounded-full blur-3xl"
            />
          </Card>
        </motion.div>
      </div>
    </section>
  );
};
