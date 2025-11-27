import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import animatedBg from "@/assets/animated-bg.jpg";
import serviceCms from "@/assets/service-cms.png";
import serviceWebapp from "@/assets/service-webapp.png";
import serviceMobile from "@/assets/service-mobile.png";
import serviceIntegration from "@/assets/service-integration.png";
import serviceSecurity from "@/assets/service-security.png";
import serviceQa from "@/assets/service-qa.png";

const services = [
  {
    image: serviceCms,
    title: "CMS Development",
    description:
      "We develop custom applications that are perfectly designed for serving the unique processes of your business.",
  },
  {
    image: serviceWebapp,
    title: "Web Apps Development",
    description:
      "Developing custom and outsourced web applications with reliable performance and flawless user experience.",
  },
  {
    image: serviceMobile,
    title: "Mobile Apps Development",
    description:
      "Our team offers professional mobile app development services for iOS and Android platforms.",
  },
  {
    image: serviceIntegration,
    title: "App Integration",
    description:
      "We provide clients with quality app integration services that improve its performance and functionality.",
  },
  {
    image: serviceSecurity,
    title: "Application Security",
    description:
      "We integrate unique security solutions in every app and product so your data is always secured.",
  },
  {
    image: serviceQa,
    title: "QA & Testing",
    description:
      "We pay a lot of attention to QA and Testing procedures to ensure the best quality of our software.",
  },
];

export const Services = () => {
  return (
    <section
      id="services"
      className="py-12 relative"
      style={{
        backgroundImage: `url(${animatedBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-background/90" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Divyal Technologies Pvt.Ltd. offers core software development services to
            deliver your projects on time, below cost and above quality expectations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: -100, scale: 0.3 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.4,
                type: "spring",
                bounce: 0.2
              }}
            >
              <Card className="glass p-4 h-full border-2 border-primary/20 shadow-md hover:shadow-lg transition-all duration-500 group relative overflow-hidden">
                {/* Animated background glow */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 z-0"
                />
                
                <motion.div
                  className="w-24 h-24 rounded-2xl flex items-center justify-center mb-6 relative z-10 overflow-hidden"
                  whileHover={{ 
                    scale: 1.08,
                    y: -5,
                    transition: { duration: 0.5 }
                  }}
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{ 
                    y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                  }}
                >
                  <motion.img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-contain"
                    whileHover={{ scale: 1.1, rotate: 3 }}
                    transition={{ duration: 0.5 }}
                  />
                </motion.div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors relative z-10">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed relative z-10">
                  {service.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
