"use client";

import React from "react";
import {
  Smile,
  Settings,
  Crown,
  Sparkles,
  Ruler,
  Star,
  Search,
  Stethoscope,
  Activity,
  HeartPulse,
  Syringe,
  Microscope,
  Dumbbell,
  Heart,
  Sun,
  Leaf,
  Flame,
  Pill,
  LucideProps
} from "lucide-react";

export const serviceIconMap: Record<string, React.ComponentType<LucideProps>> = {
  // Dental
  "🦷": Smile,
  "⚙️": Settings,
  "👑": Crown,
  "📐": Ruler,
  "⭐": Star,
  "🔍": Search,
  "🩺": Stethoscope,
  "💎": Sparkles,
  "😁": Smile,
  "🩸": Activity,
  "💍": Sparkles,
  "🏥": HeartPulse,
  "🔩": Settings,
  
  // Skin
  "✨": Sparkles,
  "🌟": Sparkles,
  "☀️": Sun,
  "🌿": Leaf,
  "💪": Dumbbell,
  "🔬": Microscope,
  "🌸": Heart,

  // Hair
  "💉": Syringe,
  "💇": Smile,
  "❄️": Activity,
  "🌱": Leaf,
  "💊": Pill,
  
  // Laser
  "⚡": Flame,
};

interface ServiceIconProps extends LucideProps {
  icon: string;
}

export default function ServiceIcon({ icon, ...props }: ServiceIconProps) {
  const IconComponent = serviceIconMap[icon] || Sparkles;
  return <IconComponent {...props} />;
}
