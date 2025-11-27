import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CreditCard, Calendar, Handshake, Scale, ArrowLeft, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import featureContract from "@/assets/feature-contract.jpg";

export default function FlexibleContract() {
  const navigate = useNavigate();

  const benefits = [
    {
      icon: CreditCard,
      title: "Simple Monthly Billing",
      description: "Transparent pricing with straightforward monthly billing cycles. No hidden costs or surprise charges."
    },
    {
      icon: Calendar,
      title: "Flexible Terms",
      description: "Contract terms that adapt to your business needs and project requirements."
    },
    {
      icon: Handshake,
      title: "Partnership Approach",
      description: "We build long-term relationships based on mutual trust and respect."
    },
    {
      icon: Scale,
      title: "Fair Agreements",
      description: "Contracts designed to protect both parties and ensure smooth collaboration."
    },
    {
      icon: FileCheck,
      title: "Custom Rules",
      description: "We create rules according to your needs, establishing a good relation between client and us."
    },
    {
      icon: CreditCard,
      title: "No Lock-ins",
      description: "Flexible exit terms that give you peace of mind and control over your engagement."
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
              src={featureContract}
              alt="Flexible Contract"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="w-28 md:w-56 mx-auto rounded-xl shadow-xl mb-6"
            />
            <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">
              Flexible Contract
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-tight">
              Flexible contract with simple monthly billing. We make rules according to need which establish a good relation between the client and us.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {benefits.map((benefit, index) => (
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
                    <benefit.icon className="w-7 h-7 text-primary-foreground" />
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-tight">
                    {benefit.description}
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
              <h2 className="text-3xl font-bold mb-4 text-gradient">Work Your Way</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-tight">
                We believe in creating partnerships, not just contracts. Our flexible engagement models are designed 
                to adapt to your changing business needs while maintaining transparency and fairness. Whether you need 
                short-term support or long-term collaboration, we'll work with you to create terms that make sense for 
                your business. Simple billing, clear terms, and mutual respect form the foundation of our client relationships.
              </p>
              <Button
                onClick={() => navigate("/#contact")}
                size="lg"
                className="bg-gradient-to-r from-primary to-primary-glow hover:opacity-90"
              >
                Discuss Contract Terms
              </Button>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
