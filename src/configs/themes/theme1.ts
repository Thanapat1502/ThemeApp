// Theme 1: Minimalist Color Configurations
export interface MinimalistThemeColors {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: {
    primary: string;
    secondary: string;
  };
  border: string;
  button: {
    bg: string;
    hover: string;
    text: string;
  };
}

export const minimalistThemeColors: MinimalistThemeColors[] = [
  {
    name: "Classic Teal",
    primary: "white",
    secondary: "black", 
    accent: "teal-500",
    background: "white",
    text: {
      primary: "black",
      secondary: "gray-600"
    },
    border: "gray-100",
    button: {
      bg: "teal-500",
      hover: "teal-600", 
      text: "white"
    }
  },
  {
    name: "Ocean Blue",
    primary: "white",
    secondary: "slate-900",
    accent: "blue-500", 
    background: "slate-50",
    text: {
      primary: "slate-900",
      secondary: "slate-600"
    },
    border: "slate-200",
    button: {
      bg: "blue-500",
      hover: "blue-600",
      text: "white"
    }
  },
  {
    name: "Forest Green",
    primary: "white",
    secondary: "gray-900",
    accent: "emerald-500",
    background: "emerald-50", 
    text: {
      primary: "gray-900",
      secondary: "gray-700"
    },
    border: "emerald-100",
    button: {
      bg: "emerald-500",
      hover: "emerald-600",
      text: "white"
    }
  },
  {
    name: "Warm Orange",
    primary: "white",
    secondary: "amber-900",
    accent: "orange-500",
    background: "orange-50",
    text: {
      primary: "amber-900", 
      secondary: "amber-700"
    },
    border: "orange-100",
    button: {
      bg: "orange-500",
      hover: "orange-600",
      text: "white"
    }
  }
];

export default minimalistThemeColors;
