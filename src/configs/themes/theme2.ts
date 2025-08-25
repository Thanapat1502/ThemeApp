// Theme 2: Thai Luxury Color Configurations
export interface ThaiLuxuryThemeColors {
  name: string;
  primary: string;
  secondary: string;
  background: string;
  primaryGradient: string;
  secondaryGradient: string;
  goldAccent: string;
  text: {
    primary: string;
    secondary: string;
    light: string;
    gold: string;
    accent: string;
  };
  button: {
    primary: {
      bg: string;
      text: string;
      hover: string;
      border: string;
    };
    secondary: {
      bg: string;
      text: string;
      hover: string;
      border: string;
    };
  };
  card: {
    bg: string;
    border: string;
    shadow: string;
  };
  ornament: string;
  pattern: string;
  menuGradients: string[];
}

export const thaiLuxuryThemeColors: ThaiLuxuryThemeColors[] = [
  {
    name: "Golden Black",
    primary: "#D4AF37", // gold
    secondary: "#000000", // black
    background: "from-black via-gray-900 to-gray-800",
    primaryGradient: "from-yellow-500 via-amber-500 to-yellow-600",
    secondaryGradient: "from-gray-900 via-black to-gray-800",
    goldAccent: "from-yellow-400 to-amber-500",
    text: {
      primary: "text-yellow-100",
      secondary: "text-amber-200",
      light: "text-white",
      gold: "text-yellow-400",
      accent: "text-yellow-300",
    },
    button: {
      primary: {
        bg: "bg-gradient-to-r from-yellow-500 to-amber-600",
        text: "text-black",
        hover: "hover:from-yellow-400 hover:to-amber-500",
        border: "border-yellow-500",
      },
      secondary: {
        bg: "bg-transparent",
        text: "text-yellow-400",
        hover: "hover:bg-yellow-400/10",
        border: "border-yellow-400",
      },
    },
    card: {
      bg: "bg-black/80",
      border: "border-2 border-yellow-400",
      shadow: "shadow-2xl",
    },
    ornament: "text-yellow-400",
    pattern: "bg-gradient-to-r from-yellow-400/20 to-amber-500/20",
    menuGradients: [
      "from-gray-800 to-gray-700",
      "from-amber-700 to-amber-600",
      "from-yellow-600 to-yellow-500",
      "from-yellow-700 to-yellow-600",
      "from-gray-700 to-amber-700",
      "from-amber-600 to-yellow-500",
    ],
  },

  {
    name: "Emerald Gold",
    primary: "#064E3B", // emerald
    secondary: "#FFD700", // gold
    background: "from-emerald-950 via-emerald-900 to-green-900",
    primaryGradient: "from-emerald-800 via-emerald-700 to-emerald-600",
    secondaryGradient: "from-yellow-500 via-amber-500 to-yellow-600",
    goldAccent: "from-yellow-400 to-yellow-500",
    text: {
      primary: "text-emerald-100",
      secondary: "text-emerald-200",
      light: "text-white",
      gold: "text-yellow-400",
      accent: "text-emerald-300",
    },
    button: {
      primary: {
        bg: "bg-gradient-to-r from-yellow-500 to-yellow-600",
        text: "text-emerald-900",
        hover: "hover:from-yellow-400 hover:to-yellow-500",
        border: "border-yellow-500",
      },
      secondary: {
        bg: "bg-transparent",
        text: "text-yellow-400",
        hover: "hover:bg-yellow-400/10",
        border: "border-yellow-400",
      },
    },
    card: {
      bg: "bg-emerald-900/80",
      border: "border-2 border-yellow-400",
      shadow: "shadow-2xl",
    },
    ornament: "text-yellow-400",
    pattern: "bg-gradient-to-r from-emerald-400/20 to-yellow-400/20",
    menuGradients: [
      "from-emerald-800 to-emerald-700",
      "from-yellow-600 to-yellow-500",
      "from-green-800 to-green-700",
      "from-amber-600 to-amber-500",
      "from-emerald-700 to-yellow-600",
      "from-yellow-500 to-emerald-600",
    ],
  },
  {
    name: "Royal Purple Gold",
    primary: "#4B0082", // royal purple
    secondary: "#FFD700", // gold
    background: "from-purple-950 via-purple-900 to-indigo-900",
    primaryGradient: "from-purple-800 via-purple-700 to-purple-600",
    secondaryGradient: "from-yellow-500 via-amber-500 to-yellow-600",
    goldAccent: "from-yellow-400 to-amber-500",
    text: {
      primary: "text-purple-100",
      secondary: "text-purple-200",
      light: "text-white",
      gold: "text-yellow-400",
      accent: "text-purple-300",
    },
    button: {
      primary: {
        bg: "bg-gradient-to-r from-yellow-500 to-amber-600",
        text: "text-purple-900",
        hover: "hover:from-yellow-400 hover:to-amber-500",
        border: "border-yellow-500",
      },
      secondary: {
        bg: "bg-transparent",
        text: "text-yellow-400",
        hover: "hover:bg-yellow-400/10",
        border: "border-yellow-400",
      },
    },
    card: {
      bg: "bg-purple-900/80",
      border: "border-2 border-yellow-400",
      shadow: "shadow-2xl",
    },
    ornament: "text-yellow-400",
    pattern: "bg-gradient-to-r from-purple-400/20 to-yellow-400/20",
    menuGradients: [
      "from-purple-800 to-purple-700",
      "from-yellow-600 to-yellow-500",
      "from-indigo-800 to-indigo-700",
      "from-amber-600 to-amber-500",
      "from-purple-700 to-yellow-600",
      "from-yellow-500 to-purple-600",
    ],
  },
];

export default thaiLuxuryThemeColors;
