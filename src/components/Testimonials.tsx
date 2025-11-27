import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Quote, Star, Sparkles } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useState } from "react";

const testimonials = [
  {
    name: "Sarah Johnson",
    company: "TechCorp Inc.",
    role: "CEO",
    content:
      "Divyal Technologies transformed our business with their exceptional web development services. Their team is professional, responsive, and truly understands our needs.",
    rating: 5,
    initials: "SJ",
  },
  {
    name: "Michael Chen",
    company: "StartupHub",
    role: "CTO",
    content:
      "Outstanding mobile app development! The team delivered beyond our expectations. Their 24/7 support is invaluable for our growing business.",
    rating: 5,
    initials: "MC",
  },
  {
    name: "Emily Rodriguez",
    company: "Global Solutions",
    role: "Product Manager",
    content:
      "Working with Divyal has been a game-changer. Their expertise in ColdFusion and dedication to quality is unmatched in the industry.",
    rating: 5,
    initials: "ER",
  },
];

export const Testimonials = () => {
  return (
    <section
      id="customers"
      className="py-20 bg-muted/30 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
            Our Happy Customers
          </h2>
          <p className="text-xl text-muted-foreground">
            See what our clients say about us
          </p>
        </motion.div>

        {/* FIXED NON-MOVING GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {testimonials.map((testimonial, index) => {
            const [isHovered, setIsHovered] = useState(false);

            return (
              <motion.div
                key={index}
                className="h-full"
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
              >
                {/* Card Container */}
                <motion.div
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  className="h-full"
                  style={{
                    transformStyle: "preserve-3d",
                    perspective: "1000px",
                  }}
                >
                  <Card className="glass-card p-8 h-full flex flex-col justify-between relative overflow-hidden border border-primary/10">
                    {/* Rotating Background */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10"
                      animate={{ rotate: isHovered ? [0, 360] : 0 }}
                      transition={{ duration: 3, ease: "linear" }}
                    />

                    {/* Quote Icon */}
                    <motion.div
                      className="absolute top-0 right-0 text-primary/10"
                      animate={{
                        rotate: [0, 10, 0],
                        scale: isHovered ? [1, 1.2, 1] : 1,
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <Quote className="w-24 h-24" />
                    </motion.div>

                    {/* Content */}
                    <div className="relative z-10 flex flex-col h-full">
                      {/* Stars */}
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 fill-primary text-primary"
                          />
                        ))}
                      </div>

                      {/* Testimonial Content */}
                      <p className="text-muted-foreground mb-6 flex-grow">
                        "{testimonial.content}"
                      </p>

                      {/* Footer */}
                      <div className="flex items-center gap-4 mt-auto">
                        <Avatar className="w-12 h-12 border-2 border-primary">
                          <AvatarFallback className="bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
                            {testimonial.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold">{testimonial.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {testimonial.role} at {testimonial.company}
                          </p>
                        </div>
                      </div>
                    </div>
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
