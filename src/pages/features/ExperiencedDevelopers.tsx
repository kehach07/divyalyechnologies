import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Award, TrendingUp, Users, Sparkles, ArrowLeft, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import featureDevelopers from "@/assets/feature-developers.jpg";

export default function ExperiencedDevelopers() {
  const navigate = useNavigate();

  const expertise = [
    {
      icon: Code,
      title: "Modern Technologies",
      description: "Our developers are proficient in the latest frameworks and technologies including React, Vue, Node.js, and cloud platforms."
    },
    {
      icon: Award,
      title: "Proven Track Record",
      description: "Over 100+ successfully delivered projects across various industries and domains."
    },
    {
      icon: TrendingUp,
      title: "Continuous Learning",
      description: "We stay up-to-date with the latest industry trends and best practices through regular training and certification."
    },
    {
      icon: Users,
      title: "Collaborative Approach",
      description: "Our team works seamlessly with your in-house teams to deliver exceptional results."
    },
    {
      icon: Sparkles,
      title: "Professional Excellence",
      description: "Highly professional developers who follow industry standards and maintain code quality."
    },
    {
      icon: Code,
      title: "Full-Stack Expertise",
      description: "From frontend to backend, databases to cloud infrastructure - we've got you covered."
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
              src={featureDevelopers}
              alt="Experienced Developers"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="w-28 md:w-56 mx-auto rounded-xl shadow-xl mb-6"
            />
            <h1 className="text-xl md:text-4xl font-bold mb-6 text-gradient">
              Experienced Developers
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-tight">
              We have fully experienced developers that are experts in various technologies and frameworks, up-to-date with latest technologies and very professional in nature.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {expertise.map((item, index) => (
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
                    <item.icon className="w-7 h-7 text-primary-foreground" />
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-tight">
                    {item.description}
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
              <h2 className="text-3xl font-bold mb-4 text-gradient">Partner with Experts</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-tight">
                Our team of experienced developers brings years of expertise across multiple domains and technologies. 
                We combine technical excellence with professional work ethics to deliver solutions that exceed expectations. 
                Whether it's a complex enterprise application or a cutting-edge web platform, our developers have the skills 
                and experience to bring your vision to life.
              </p>
              <Button
                onClick={() => navigate("/#contact")}
                size="lg"
                className="bg-gradient-to-r from-primary to-primary-glow hover:opacity-90"
              >
                Hire Our Developers
              </Button>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
