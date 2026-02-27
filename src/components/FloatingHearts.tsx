import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

const FloatingHearts = () => {
  const [hearts, setHearts] = useState<{ id: number; x: number; size: number; delay: number }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => {
        const newHeart = {
          id: Date.now(),
          x: Math.random() * 100,
          size: 14 + Math.random() * 20,
          delay: Math.random() * 0.5,
        };
        return [...prev.slice(-12), newHeart];
      });
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ opacity: 1, y: 0, x: `${heart.x}%` }}
            animate={{ opacity: 0, y: -200, rotate: [0, 15, -15, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 3, delay: heart.delay, ease: "easeOut" }}
            className="absolute bottom-0"
            style={{ left: `${heart.x}%` }}
          >
            <Heart
              size={heart.size}
              className="text-love-red fill-love-red"
              style={{ opacity: 0.7 }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default FloatingHearts;
