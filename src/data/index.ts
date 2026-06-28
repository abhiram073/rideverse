import { 
  Zap, 
  Settings2, 
  Weight, 
  Gauge, 
  ListFilter 
} from "lucide-react";

export const NAVIGATION = [
  { label: "HOME", href: "#" },
  { label: "SPECIFICATIONS", href: "#" },
  { label: "FEATURES", href: "#" },
  { label: "GALLERY", href: "#" },
  { label: "PERFORMANCE", href: "#" },
  { label: "ACCESSORIES", href: "#" },
];

export const SOCIAL_LINKS = [
  { icon: "instagram", href: "#" },
  { icon: "youtube", href: "#" },
  { icon: "facebook", href: "#" },
];

export const BIKE_STATS = [
  {
    icon: Zap,
    value: 128,
    suffix: " PS",
    label: "MAX POWER",
  },
  {
    icon: Settings2,
    value: 80,
    suffix: " Nm",
    label: "PEAK TORQUE",
  },
  {
    icon: Weight,
    value: 189,
    suffix: " KG",
    label: "WET WEIGHT",
  },
  {
    icon: Gauge,
    value: 250,
    suffix: "+ KM/H",
    label: "TOP SPEED",
  },
  {
    icon: ListFilter,
    value: 3,
    suffix: "",
    label: "RIDING MODES",
  },
];

export const FEATURE_CARDS = [
  {
    title: "ENGINE",
    subtitle: "765cc",
    description: "The Street Triple RS is powered by a 765cc triple engine delivering explosive power and thrilling performance.",
    image: "/features/engine.jpg", // Note: The user can provide these later, we'll use gradients/placeholders visually if missing
  },
  {
    title: "TFT DISPLAY",
    subtitle: "",
    description: "",
    image: "/features/tft.jpg",
  },
  {
    title: "BREMBO BRAKES",
    subtitle: "",
    description: "",
    image: "/features/brakes.jpg",
  },
  {
    title: "ÖHLINS SUSPENSION",
    subtitle: "",
    description: "",
    image: "/features/suspension.jpg",
  },
  {
    title: "QUICK SHIFTER",
    subtitle: "",
    description: "",
    image: "/features/shifter.jpg",
  },
];
