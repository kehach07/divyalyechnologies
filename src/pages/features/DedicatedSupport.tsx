import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import supportHero from "@/assets/support-hero.jpg";
import supportMonitoring from "@/assets/support-monitoring.jpg";
import supportCoding from "@/assets/support-coding.jpg";

export default function DedicatedSupport() {
  const navigate = useNavigate();

  const highlights = [
    {
      image: supportMonitoring,
      title: "Real-Time Monitoring",
      description: "24/7 monitoring of your systems with instant alerts and proactive maintenance to prevent issues before they impact your business."
    },
    {
      image: supportCoding,
      title: "Expert Team",
      description: "Dedicated developers ready to jump in and resolve any live issues. Fast response times and deep technical expertise."
    },
    {
      image: supportHero,
      title: "Always Available",
      description: "Round-the-clock support across all time zones. Your success is our priority, any time of day or night."
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <section className="pt-24 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />

        <div className="container mx-auto px-4 relative z-10">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-8 group"
          >
            <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Button>

          {/* Hero Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient">
                Dedicated Team & 24/7 Support
              </h1>
              <p className="text-xl text-muted-foreground leading-tight mb-8">
                We have a dedicated team of full-time, scalable developers who are flexible and provide 24/7 support to solve any live issues. Your success never sleeps, and neither do we.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-primary/10 rounded-lg p-4 flex-1 min-w-[150px]">
                  <div className="text-3xl font-bold text-primary mb-1">24/7</div>
                  <div className="text-sm text-muted-foreground">Always Available</div>
                </div>
                <div className="bg-primary/10 rounded-lg p-4 flex-1 min-w-[150px]">
                  <div className="text-3xl font-bold text-primary mb-1">&lt;15min</div>
                  <div className="text-sm text-muted-foreground">Response Time</div>
                </div>
                <div className="bg-primary/10 rounded-lg p-4 flex-1 min-w-[150px]">
                  <div className="text-3xl font-bold text-primary mb-1">99.9%</div>
                  <div className="text-sm text-muted-foreground">Uptime SLA</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <motion.img
                src={supportHero}
                alt="24/7 Support Team"
                className="rounded-2xl shadow-2xl w-full"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
            </motion.div>
          </div>

          {/* Highlights Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              >
                <Card className="glass-card overflow-hidden h-full hover:glow transition-all duration-300 group">
                  <motion.div
                    className="relative h-48 overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img
                      src={highlight.image}
                      alt={highlight.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 " />
                  </motion.div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                      {highlight.title}
                    </h3>
                    <p className="text-muted-foreground leading-tight">
                      {highlight.description}
                    </p>
                  </div>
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
              <h2 className="text-3xl font-bold mb-4 text-gradient">Why Choose Our Support?</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-tight">
                Our support and maintenance services are designed to provide you with peace of mind. 
                With round-the-clock monitoring, proactive maintenance, and rapid response times, 
                we ensure your systems remain secure, performant, and available when you need them most.
              </p>
              <Button
                onClick={() => navigate("/#contact")}
                size="lg"
                className="bg-gradient-to-r from-primary to-primary-glow hover:opacity-90"
              >
                Get Started with Support
              </Button>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
