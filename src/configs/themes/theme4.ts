// Theme 4: Tropical Color Configurations
export interface TropicalThemeColors {
  name: string;
  primaryGradient: string;
  secondaryGradient: string;
  accentGradient: string;
  background: string;
  text: {
    primary: string;
    secondary: string;
    light: string;
  };
  button: {
    primary: {
      bg: string;
      hover: string;
      text: string;
    };
    secondary: {
      bg: string;
      hover: string;
      text: string;
    };
  };
  card: {
    bg: string;
    shadow: string;
  };
  accent: string;
  menuGradients: string[];
}

export const tropicalThemeColors: TropicalThemeColors[] = [
  {
    name: "Ocean Paradise",
    primaryGradient: "from-cyan-400 via-blue-500 to-teal-600",
    secondaryGradient: "from-blue-400 via-cyan-500 to-emerald-500",
    accentGradient: "from-emerald-400 to-cyan-500",
    background: "from-cyan-100 via-blue-50 to-teal-50",
    text: {
      primary: "text-slate-800",
      secondary: "text-slate-600",
      light: "text-white"
    },
    button: {
      primary: {
        bg: "bg-cyan-500",
        hover: "hover:bg-cyan-600",
        text: "text-white"
      },
      secondary: {
        bg: "bg-white",
        hover: "hover:bg-cyan-50",
        text: "text-cyan-600"
      }
    },
    card: {
      bg: "bg-white/80",
      shadow: "shadow-xl"
    },
    accent: "cyan-500",
    menuGradients: [
      "from-cyan-400 to-blue-500",
      "from-blue-400 to-teal-500",
      "from-teal-400 to-emerald-500",
      "from-emerald-400 to-cyan-500",
      "from-blue-500 to-cyan-400",
      "from-cyan-500 to-teal-400"
    ]
  },
  {
    name: "Sunset Beach",
    primaryGradient: "from-orange-400 via-pink-500 to-red-500",
    secondaryGradient: "from-yellow-400 via-orange-500 to-pink-500",
    accentGradient: "from-pink-400 to-orange-500",
    background: "from-orange-100 via-pink-50 to-red-50",
    text: {
      primary: "text-slate-800",
      secondary: "text-slate-600",
      light: "text-white"
    },
    button: {
      primary: {
        bg: "bg-orange-500",
        hover: "hover:bg-orange-600",
        text: "text-white"
      },
      secondary: {
        bg: "bg-white",
        hover: "hover:bg-orange-50",
        text: "text-orange-600"
      }
    },
    card: {
      bg: "bg-white/80",
      shadow: "shadow-xl"
    },
    accent: "orange-500",
    menuGradients: [
      "from-orange-400 to-pink-500",
      "from-pink-400 to-red-500",
      "from-yellow-400 to-orange-500",
      "from-red-400 to-pink-500",
      "from-orange-500 to-yellow-400",
      "from-pink-500 to-orange-400"
    ]
  },
  {
    name: "Jungle Adventure",
    primaryGradient: "from-green-400 via-emerald-500 to-teal-600",
    secondaryGradient: "from-lime-400 via-green-500 to-emerald-500",
    accentGradient: "from-emerald-400 to-green-500",
    background: "from-green-100 via-emerald-50 to-teal-50",
    text: {
      primary: "text-slate-800",
      secondary: "text-slate-600",
      light: "text-white"
    },
    button: {
      primary: {
        bg: "bg-emerald-500",
        hover: "hover:bg-emerald-600",
        text: "text-white"
      },
      secondary: {
        bg: "bg-white",
        hover: "hover:bg-emerald-50",
        text: "text-emerald-600"
      }
    },
    card: {
      bg: "bg-white/80",
      shadow: "shadow-xl"
    },
    accent: "emerald-500",
    menuGradients: [
      "from-green-400 to-emerald-500",
      "from-emerald-400 to-teal-500",
      "from-lime-400 to-green-500",
      "from-teal-400 to-emerald-500",
      "from-emerald-500 to-green-400",
      "from-green-500 to-lime-400"
    ]
  },
  {
    name: "Island Breeze",
    primaryGradient: "from-purple-400 via-blue-500 to-cyan-500",
    secondaryGradient: "from-indigo-400 via-purple-500 to-blue-500",
    accentGradient: "from-blue-400 to-purple-500",
    background: "from-purple-100 via-blue-50 to-cyan-50",
    text: {
      primary: "text-slate-800",
      secondary: "text-slate-600",
      light: "text-white"
    },
    button: {
      primary: {
        bg: "bg-purple-500",
        hover: "hover:bg-purple-600",
        text: "text-white"
      },
      secondary: {
        bg: "bg-white",
        hover: "hover:bg-purple-50",
        text: "text-purple-600"
      }
    },
    card: {
      bg: "bg-white/80",
      shadow: "shadow-xl"
    },
    accent: "purple-500",
    menuGradients: [
      "from-purple-400 to-blue-500",
      "from-blue-400 to-cyan-500",
      "from-indigo-400 to-purple-500",
      "from-cyan-400 to-blue-500",
      "from-blue-500 to-purple-400",
      "from-purple-500 to-indigo-400"
    ]
  }
];

export default tropicalThemeColors;
