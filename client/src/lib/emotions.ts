import type { EmotionType } from "@shared/schema";

export interface EmotionConfig {
  label: string;
  color: string;
  colorHsl: string;
  icon: string;
  description: string;
  musicGenres: string[];
}

export const emotionConfigs: Record<EmotionType, EmotionConfig> = {
  happy: {
    label: "Happy",
    color: "#FACC15",
    colorHsl: "50 90% 60%",
    icon: "😊",
    description: "Feeling joyful and upbeat",
    musicGenres: ["pop", "dance", "indie"],
  },
  sad: {
    label: "Sad",
    color: "#60A5FA",
    colorHsl: "220 60% 60%",
    icon: "😢",
    description: "Feeling blue or melancholic",
    musicGenres: ["acoustic", "indie", "classical"],
  },
  angry: {
    label: "Angry",
    color: "#EF4444",
    colorHsl: "0 75% 55%",
    icon: "😠",
    description: "Feeling intense or frustrated",
    musicGenres: ["rock", "metal", "hip-hop"],
  },
  calm: {
    label: "Calm",
    color: "#34D399",
    colorHsl: "160 50% 55%",
    icon: "😌",
    description: "Feeling peaceful and relaxed",
    musicGenres: ["ambient", "classical", "jazz"],
  },
  energetic: {
    label: "Energetic",
    color: "#EC4899",
    colorHsl: "340 80% 60%",
    icon: "⚡",
    description: "Feeling pumped and motivated",
    musicGenres: ["electronic", "workout", "rock"],
  },
  neutral: {
    label: "Neutral",
    color: "#A1A1AA",
    colorHsl: "0 0% 65%",
    icon: "😐",
    description: "Feeling balanced and steady",
    musicGenres: ["pop", "indie", "folk"],
  },
};

export function getEmotionConfig(emotion: EmotionType): EmotionConfig {
  return emotionConfigs[emotion] || emotionConfigs.neutral;
}
