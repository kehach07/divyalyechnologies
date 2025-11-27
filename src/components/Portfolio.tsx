import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const technologies = ["All", "Vue", "React", "Python", "Flask", "Django", "Node.js", "ColdFusion"];

const projects = [
  { id: 1, name: "E-Commerce Platform", tech: "React", description: "Modern shopping experience with advanced features" },
  { id: 2, name: "Task Management App", tech: "Vue", description: "Collaborative project management solution" },
  { id: 3, name: "AI Analytics Dashboard", tech: "Python", description: "Real-time data visualization with ML insights" },
  { id: 4, name: "Social Media App", tech: "React", description: "Connect and share with friends worldwide" },
  { id: 5, name: "Restaurant Booking", tech: "Vue", description: "Seamless table reservation system" },
  { id: 6, name: "Weather Forecast App", tech: "Flask", description: "Accurate weather predictions and alerts" },
  { id: 7, name: "Fitness Tracker", tech: "React", description: "Monitor your health and fitness goals" },
  { id: 8, name: "Blog Platform", tech: "Django", description: "Content management for bloggers" },
  { id: 9, name: "Chat Application", tech: "Node.js", description: "Real-time messaging platform" },
  { id: 10, name: "Invoice Generator", tech: "ColdFusion", description: "Professional invoice management system" },
  { id: 11, name: "Portfolio Website", tech: "React", description: "Showcase your work beautifully" },
  { id: 12, name: "Learning Platform", tech: "Vue", description: "Interactive online education system" },
  { id: 13, name: "Inventory System", tech: "Python", description: "Track and manage stock efficiently" },
  { id: 14, name: "Music Streaming App", tech: "React", description: "Stream your favorite tracks anywhere" },
  { id: 15, name: "Recipe Finder", tech: "Flask", description: "Discover delicious recipes instantly" },
  { id: 16, name: "Event Management", tech: "Django", description: "Plan and organize events seamlessly" },
  { id: 17, name: "CRM System", tech: "Node.js", description: "Manage customer relationships effectively" },
  { id: 18, name: "Booking System", tech: "ColdFusion", description: "Appointment scheduling made easy" },
  { id: 19, name: "News Aggregator", tech: "Vue", description: "Stay updated with latest news" },
  { id: 20, name: "Video Platform", tech: "React", description: "Share and watch video content" },
];

export const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(p => p.tech === activeFilter);

  return (
    <section id="portfolio" className="py-12 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-96 h-96 rounded-full bg-primary/5 blur-3xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 50 - 25],
              y: [0, Math.random() * 50 - 25],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-semibold mb-2 block">Our Work</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Portfolio</span><span className="text-[#9b9b9a]"> Showcase</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our diverse range of successful projects
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {technologies.map((tech) => (
            <Button
              key={tech}
              onClick={() => setActiveFilter(tech)}
              variant={activeFilter === tech ? "default" : "outline"}
              className={`transition-all duration-300 ${
                activeFilter === tech 
                  ? "bg-primary text-primary-foreground scale-105 shadow-lg" 
                  : "hover:scale-105 hover:border-primary"
              }`}
            >
              {tech}
            </Button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, rotateY: -90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.05,
                  type: "spring"
                }}
                style={{ perspective: "1000px" }}
              >
                <Card className="bg-primary/5 p-4 h-full border-2 border-primary/20 hover:border-primary transition-all duration-700 group">
                  {/* Project Image Placeholder */}
                  <div className="w-full h-40 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden transition-transform duration-700">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30"
                      animate={{
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                    <span className="text-4xl font-bold text-primary/50 relative z-10">
                      {project.id}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold group-hover:text-primary transition-colors">
                      {project.name}
                    </h3>
                    <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded-full">
                      {project.tech}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full group-hover:bg-primary/10 transition-colors"
                  >
                    Visit Project
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
