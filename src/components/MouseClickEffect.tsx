import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface ClickEffect {
  id: number;
  x: number;
  y: number;
}

export const MouseClickEffect = () => {
  const [clicks, setClicks] = useState<ClickEffect[]>([]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const newClick = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
      };

      setClicks((prev) => [...prev, newClick]);

      // Remove the effect after animation completes
      setTimeout(() => {
        setClicks((prev) => prev.filter((click) => click.id !== newClick.id));
      }, 1000);
    };

    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      <AnimatePresence>
        {clicks.map((click) => (
          <motion.div
            key={click.id}
            initial={{ 
              opacity: 1, 
              scale: 0,
              x: click.x - 20,
              y: click.y - 20,
            }}
            animate={{ 
              opacity: 0, 
              scale: 1,
              rotate: [0, -10, 10, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: 0.8,
              ease: "easeOut"
            }}
            className="absolute"
          >
            <div className="text-4xl font-bold text-primary drop-shadow-lg">
              D
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
