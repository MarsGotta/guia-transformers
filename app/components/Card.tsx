"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  glow?: "blue" | "purple" | "green" | "orange" | "none";
  hover?: boolean;
}

const glowColors = {
  blue: "hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] border-blue-500/20",
  purple:
    "hover:shadow-[0_0_30px_rgba(139,92,246,0.2)] border-purple-500/20",
  green: "hover:shadow-[0_0_30px_rgba(34,197,94,0.2)] border-green-500/20",
  orange:
    "hover:shadow-[0_0_30px_rgba(249,115,22,0.2)] border-orange-500/20",
  none: "border-white/10",
};

export default function Card({
  children,
  className = "",
  delay = 0,
  glow = "none",
  hover = true,
}: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -4 } : undefined}
      className={`bg-white/5 backdrop-blur-sm border rounded-2xl p-6 transition-all duration-300 ${glowColors[glow]} ${className}`}
    >
      {children}
    </motion.div>
  );
}
