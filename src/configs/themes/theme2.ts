// Theme 2: Colorful Color Configurations
export interface ColorfulThemeColors {
  name: string;
  primaryGradient: string;
  secondaryGradient: string;
  accentGradient: string;
  background: string;
  text: {
    primary: string;
    secondary: string;
  };
  button: {
    bg: string;
    hover: string;
    text: string;
  };
  menuGradients: string[];
}

export const colorfulThemeColors: ColorfulThemeColors[] = [
  {
    name: "Rainbow Burst",
    primaryGradient: "from-yellow-400 via-pink-500 to-purple-600",
    secondaryGradient: "from-pink-400 via-purple-500 to-blue-500",
    accentGradient: "from-green-400 to-blue-500",
    background: "from-pink-400 via-purple-500 to-blue-500",
    text: {
      primary: "white",
      secondary: "white"
    },
    button: {
      bg: "white",
      hover: "yellow-300",
      text: "purple-600"
    },
    menuGradients: [
      "from-pink-500 to-rose-500",
      "from-purple-500 to-indigo-500",
      "from-blue-500 to-cyan-500",
      "from-green-500 to-emerald-500",
      "from-yellow-500 to-orange-500"
    ]
  },
  {
    name: "Sunset Vibes",
    primaryGradient: "from-orange-400 via-red-500 to-pink-600",
    secondaryGradient: "from-red-400 via-pink-500 to-purple-500",
    accentGradient: "from-yellow-400 to-red-500",
    background: "from-red-400 via-pink-500 to-purple-500",
    text: {
      primary: "white",
      secondary: "white"
    },
    button: {
      bg: "white",
      hover: "orange-300",
      text: "red-600"
    },
    menuGradients: [
      "from-red-500 to-pink-500",
      "from-orange-500 to-red-500",
      "from-yellow-500 to-orange-500",
      "from-pink-500 to-purple-500",
      "from-purple-500 to-pink-500"
    ]
  },
  {
    name: "Ocean Waves",
    primaryGradient: "from-cyan-400 via-blue-500 to-indigo-600",
    secondaryGradient: "from-blue-400 via-cyan-500 to-teal-500",
    accentGradient: "from-teal-400 to-blue-500",
    background: "from-blue-400 via-cyan-500 to-teal-500",
    text: {
      primary: "white",
      secondary: "white"
    },
    button: {
      bg: "white",
      hover: "cyan-300",
      text: "blue-600"
    },
    menuGradients: [
      "from-blue-500 to-cyan-500",
      "from-cyan-500 to-teal-500",
      "from-teal-500 to-blue-500",
      "from-indigo-500 to-blue-500",
      "from-blue-500 to-indigo-500"
    ]
  },
  {
    name: "Forest Magic",
    primaryGradient: "from-green-400 via-emerald-500 to-teal-600",
    secondaryGradient: "from-emerald-400 via-green-500 to-lime-500",
    accentGradient: "from-lime-400 to-green-500",
    background: "from-emerald-400 via-green-500 to-lime-500",
    text: {
      primary: "white",
      secondary: "white"
    },
    button: {
      bg: "white",
      hover: "green-300",
      text: "emerald-600"
    },
    menuGradients: [
      "from-green-500 to-emerald-500",
      "from-emerald-500 to-teal-500",
      "from-lime-500 to-green-500",
      "from-teal-500 to-cyan-500",
      "from-green-500 to-lime-500"
    ]
  }
];

export default colorfulThemeColors;
