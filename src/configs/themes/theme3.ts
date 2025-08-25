// Theme 3: Professional Color Configurations
export interface ProfessionalThemeColors {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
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
      border: string;
      text: string;
      hover: string;
    };
  };
  card: {
    bg: string;
    shadow: string;
  };
}

export const professionalThemeColors: ProfessionalThemeColors[] = [
  {
    name: "Corporate Navy",
    primary: "slate-800",
    secondary: "slate-700",
    accent: "amber-500",
    background: "gray-50",
    text: {
      primary: "slate-800",
      secondary: "gray-600",
      light: "gray-300"
    },
    button: {
      primary: {
        bg: "slate-800",
        hover: "slate-700",
        text: "white"
      },
      secondary: {
        border: "slate-600",
        text: "slate-600",
        hover: "slate-600"
      }
    },
    card: {
      bg: "white",
      shadow: "shadow-lg"
    }
  },
  {
    name: "Executive Blue",
    primary: "blue-900",
    secondary: "blue-800",
    accent: "yellow-500",
    background: "blue-50",
    text: {
      primary: "blue-900",
      secondary: "blue-700",
      light: "blue-300"
    },
    button: {
      primary: {
        bg: "blue-900",
        hover: "blue-800",
        text: "white"
      },
      secondary: {
        border: "blue-700",
        text: "blue-700",
        hover: "blue-700"
      }
    },
    card: {
      bg: "white",
      shadow: "shadow-lg"
    }
  },
  {
    name: "Modern Charcoal",
    primary: "gray-900",
    secondary: "gray-800",
    accent: "emerald-500",
    background: "gray-100",
    text: {
      primary: "gray-900",
      secondary: "gray-700",
      light: "gray-400"
    },
    button: {
      primary: {
        bg: "gray-900",
        hover: "gray-800",
        text: "white"
      },
      secondary: {
        border: "gray-700",
        text: "gray-700",
        hover: "gray-700"
      }
    },
    card: {
      bg: "white",
      shadow: "shadow-lg"
    }
  },
  {
    name: "Elegant Purple",
    primary: "purple-900",
    secondary: "purple-800",
    accent: "orange-500",
    background: "purple-50",
    text: {
      primary: "purple-900",
      secondary: "purple-700",
      light: "purple-300"
    },
    button: {
      primary: {
        bg: "purple-900",
        hover: "purple-800",
        text: "white"
      },
      secondary: {
        border: "purple-700",
        text: "purple-700",
        hover: "purple-700"
      }
    },
    card: {
      bg: "white",
      shadow: "shadow-lg"
    }
  }
];

export default professionalThemeColors;
