import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { useState, useEffect } from "react";
import workflowDiscovery from "@/assets/workflow-discovery.jpg";
import workflowDesign from "@/assets/workflow-design.jpg";
import workflowTesting from "@/assets/workflow-testing.jpg";
import workflowLaunch from "@/assets/workflow-launch.jpg";

const steps = [
  {
    number: "01",
    title: "Discovery & Planning",
    description: "We start by understanding your business goals, target audience, and technical requirements. Through collaborative workshops and strategic planning sessions, we create a detailed roadmap that aligns technology with your vision.",
    image: workflowDiscovery,
    details: ["Requirements gathering", "Technical architecture", "Project timeline", "Resource allocation"]
  },
  {
    number: "02",
    title: "Design & Development",
    description: "Our expert designers and developers work in parallel to bring your vision to life. We create intuitive user interfaces backed by robust, scalable code using cutting-edge technologies and best practices.",
    image: workflowDesign,
    details: ["UI/UX design", "Frontend development", "Backend architecture", "API integration"]
  },
  {
    number: "03",
    title: "Testing & QA",
    description: "Quality is non-negotiable. Our QA team performs comprehensive testing across devices and browsers, including automated tests, performance benchmarks, and security audits to ensure flawless functionality.",
    image: workflowTesting,
    details: ["Automated testing", "Manual QA", "Performance testing", "Security audit"]
  },
  {
    number: "04",
    title: "Launch & Support",
    description: "We handle seamless deployment to production with zero downtime. Post-launch, our 24/7 support team monitors performance, handles updates, and ensures your application continues to exceed expectations.",
    image: workflowLaunch,
    details: ["Deployment strategy", "Launch monitoring", "24/7 support", "Continuous improvement"]
  },
];

export const HowWeWork = () => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="how-we-work" className="py-12 relative overflow-hidden bg-gradient-to-b from-background via-muted/10 to-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
            Our Strategic Process
          </h2>
          <p className="text-xl text-muted-foreground">
            From concept to launch in four proven steps
          </p>
        </motion.div>

        {/* Slideshow Container */}
        <div className="max-w-6xl mx-auto">
          <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden border border-primary/20">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 100, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -100, scale: 0.95 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Card className="glass-card h-full relative overflow-hidden shadow-lg shadow-primary/10">
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <img
                      src={steps[currentStep].image}
                      alt={steps[currentStep].title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
                  </div>

                  {/* Content */}
                  <div className="relative h-full flex items-center">
                    <div className="w-full md:w-2/3 p-8 md:p-12">
                      {/* Step Number */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 backdrop-blur-sm border-2 border-primary mb-6"
                      >
                        <span className="text-2xl font-bold text-primary">{steps[currentStep].number}</span>
                      </motion.div>

                      {/* Title */}
                      <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-3xl md:text-4xl font-bold mb-4 text-gradient"
                      >
                        {steps[currentStep].title}
                      </motion.h3>

                      {/* Description */}
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-lg text-muted-foreground leading-relaxed mb-6"
                      >
                        {steps[currentStep].description}
                      </motion.p>

                      {/* Details List */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="grid grid-cols-2 gap-3"
                      >
                        {steps[currentStep].details.map((detail, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 + idx * 0.1 }}
                            className="flex items-center gap-2"
                          >
                            <div className="w-2 h-2 rounded-full bg-primary" />
                            <span className="text-sm text-muted-foreground">{detail}</span>
                          </motion.div>
                        ))}
                      </motion.div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentStep
                    ? 'w-12 h-3 bg-primary'
                    : 'w-3 h-3 bg-primary/30 hover:bg-primary/50'
                }`}
                aria-label={`Go to step ${index + 1}`}
              />
            ))}
          </div>

          {/* Step Labels */}
          <div className="grid grid-cols-4 gap-4 mt-8">
            {steps.map((step, index) => (
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={`p-3 rounded-lg text-center transition-all duration-300 ${
                  index === currentStep
                    ? 'bg-primary/20 border-2 border-primary'
                    : 'bg-muted/50 border-2 border-transparent hover:border-primary/50'
                }`}
              >
                <div className="text-sm font-semibold mb-1">{step.number}</div>
                <div className={`text-xs ${index === currentStep ? 'text-primary' : 'text-muted-foreground'}`}>
                  {step.title}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
