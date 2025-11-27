import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import featureSupport from "@/assets/feature-support.jpg";
import featureDevelopers from "@/assets/feature-developers.jpg";
import featureContract from "@/assets/feature-contract.jpg";
import featureSecurity from "@/assets/feature-security.jpg";

const features = [
  {
    image: featureSupport,
    title: "Dedicated Team & 24/7 Support",
    description:
      "We have a dedicated team of full-time, scalable team of trusted developers who are flexible and support 24/7 hours to solve any live issues.",
    slug: "dedicated-support"
  },
  {
    image: featureDevelopers,
    title: "Experienced Developers",
    description:
      "We have fully experienced developers that are experts in various technologies and frameworks, up-to-date with latest technologies and very professional in nature.",
    slug: "experienced-developers"
  },
  {
    image: featureContract,
    title: "Flexible Contract",
    description:
      "Flexible contract with simple monthly billing. We make rules according to need which establish a good relation between the client and us.",
    slug: "flexible-contract"
  },
  {
    image: featureSecurity,
    title: "Proper Security",
    description:
      "We know the importance of customer data to protect from outside the world. We offer proper security to client's website to protect from Web Security Vulnerabilities.",
    slug: "proper-security"
  },
];

export const Features = () => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [15, -15]);

  return (
    <section ref={containerRef} id="features" className="py-12 relative overflow-hidden">
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 -z-10 opacity-30"
        animate={{
          background: [
            "radial-gradient(circle at 20% 50%, hsl(var(--primary) / 0.15) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 50%, hsl(var(--primary) / 0.15) 0%, transparent 50%)",
            "radial-gradient(circle at 20% 50%, hsl(var(--primary) / 0.15) 0%, transparent 50%)",
          ],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      {/* Dynamic floating particles */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 -z-10"
      >
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${4 + Math.random() * 8}px`,
              height: `${4 + Math.random() * 8}px`,
              background: `hsl(var(--primary) / ${0.1 + Math.random() * 0.3})`,
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
            Our Features
          </h2>
          <p className="text-xl text-muted-foreground">
            Why Choose Divyal Technologies
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const cardY = useTransform(
              scrollYProgress,
              [0, 1],
              [30 * (index % 2 === 0 ? 1 : -1), -30 * (index % 2 === 0 ? 1 : -1)]
            );

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.15,
                }}
              >
                <motion.div
                  whileHover={{
                    y: -5,
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20, duration: 0.5 }}
                  style={{ 
                    transformStyle: "preserve-3d",
                    perspective: "1000px"
                  }}
                >
                  <Card className="glass-card h-full transition-all duration-700 group cursor-pointer border-primary/10 relative overflow-hidden shadow-md hover:shadow-lg hover:shadow-primary/5">
                    {/* Animated gradient overlay */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 z-0"
                      initial={false}
                      transition={{ duration: 0.4 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5"
                        animate={{
                          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                      />
                    </motion.div>

                    {/* Compact image header with overlay */}
                    <motion.div 
                      className="relative h-32 overflow-hidden"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.img
                        src={feature.image}
                        alt={feature.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                      
                      {/* Floating sparkles */}
                      <motion.div className="absolute inset-0 opacity-0 group-hover:opacity-100">
                        {[...Array(3)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute"
                            style={{
                              left: `${20 + i * 30}%`,
                              top: `${30 + i * 10}%`,
                            }}
                            animate={{
                              y: [0, -15, 0],
                              opacity: [0, 1, 0],
                              scale: [0, 1.2, 0],
                              rotate: [0, 180, 360],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: i * 0.3,
                            }}
                          >
                            <Sparkles className="w-4 h-4 text-primary" />
                          </motion.div>
                        ))}
                      </motion.div>
                    </motion.div>

                    {/* Content section */}
                    <div className="p-5 relative z-10">
                      <motion.h3 
                        className="text-lg font-bold mb-2 group-hover:text-primary transition-colors"
                        initial={false}
                        whileHover={{ x: 5 }}
                      >
                        {feature.title}
                      </motion.h3>
                      <p className="text-sm text-muted-foreground leading-tight mb-4 line-clamp-3">
                        {feature.description}
                      </p>
                      
                      <motion.div
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <Button
                          onClick={() => {
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                            setTimeout(() => navigate(`/features/${feature.slug}`), 500);
                          }}
                          variant="ghost"
                          size="sm"
                          className="px-0 h-auto font-semibold text-primary hover:text-primary/80 hover:bg-transparent group/btn"
                        >
                          Explore More
                          <motion.div
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            <ArrowRight className="ml-2 w-4 h-4" />
                          </motion.div>
                        </Button>
                      </motion.div>
                    </div>

                    {/* Corner accent */}
                    <motion.div
                      className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100"
                      initial={false}
                      transition={{ duration: 0.3 }}
                    />
                  </Card>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
