import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Lock, Eye, ShieldCheck, FileCheck, ArrowLeft, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import featureSecurity from "@/assets/feature-security.jpg";

export default function ProperSecurity() {
  const navigate = useNavigate();

  const securityFeatures = [
    {
      icon: Shield,
      title: "Data Protection",
      description: "Comprehensive data protection measures to keep your customer information safe from unauthorized access."
    },
    {
      icon: Lock,
      title: "Encryption",
      description: "End-to-end encryption for data in transit and at rest, ensuring maximum security."
    },
    {
      icon: ShieldCheck,
      title: "Vulnerability Assessment",
      description: "Regular security audits and vulnerability assessments to identify and fix potential threats."
    },
    {
      icon: Eye,
      title: "Continuous Monitoring",
      description: "24/7 security monitoring to detect and respond to threats in real-time."
    },
    {
      icon: FileCheck,
      title: "Compliance",
      description: "Adherence to industry standards and compliance requirements including GDPR, ISO 27001."
    },
    {
      icon: Shield,
      title: "Web Security",
      description: "Protection against common web vulnerabilities like SQL injection, XSS, CSRF, and more."
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <section className="pt-24 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          {[...Array(10)].map((_, i) => (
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
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-8 group"
          >
            <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.img
              src={featureSecurity}
              alt="Proper Security"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="w-28 md:w-56 mx-auto rounded-xl shadow-xl mb-6"
            />
            <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">
              Proper Security
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-tight">
              We know the importance of customer data to protect from outside the world. We offer proper security to client's website to protect from Web Security Vulnerabilities.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {securityFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="glass-card p-6 h-full hover:glow transition-all duration-300 group">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center mb-4 shadow-lg"
                  >
                    <feature.icon className="w-7 h-7 text-primary-foreground" />
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-tight">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center"
          >
            <Card className="glass-card p-8 max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-4 text-gradient">Security First Approach</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-tight">
                In today's digital landscape, security is not optional - it's essential. We integrate security best practices 
                into every layer of your application, from secure coding practices to infrastructure hardening. Our team stays 
                up-to-date with the latest security threats and implements proactive measures to protect your business and 
                your customers' data. With ISO 27001 certification and years of experience, we ensure your applications are 
                built on a foundation of security and trust.
              </p>
              <Button
                onClick={() => navigate("/#contact")}
                size="lg"
                className="bg-gradient-to-r from-primary to-primary-glow hover:opacity-90"
              >
                Secure Your Application
              </Button>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
