// Theme 6: Formal Color Configurations
export interface FormalThemeColors {
  name: string;
  background: string;
  primary: string;
  secondary: string;
  accent: string;
  text: {
    primary: string;
    secondary: string;
    light: string;
    muted: string;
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
      border: string;
    };
  };
  card: {
    bg: string;
    border: string;
    shadow: string;
  };
  nav: {
    bg: string;
    text: string;
  };
}

export const formalThemeColors: FormalThemeColors[] = [
  {
    name: "Executive Black",
    background: "bg-gray-50",
    primary: "bg-black",
    secondary: "bg-gray-800",
    accent: "yellow-500",
    text: {
      primary: "text-black",
      secondary: "text-gray-700",
      light: "text-white",
      muted: "text-gray-500",
    },
    button: {
      primary: {
        bg: "bg-black",
        hover: "hover:bg-gray-800",
        text: "text-white",
      },
      secondary: {
        bg: "bg-white",
        hover: "hover:bg-gray-50",
        text: "text-black",
        border: "border-black",
      },
    },
    card: {
      bg: "bg-white",
      border: "border-gray-200",
      shadow: "shadow-lg",
    },
    nav: {
      bg: "bg-black",
      text: "text-white",
    },
  },
  {
    name: "Navy Authority",
    background: "bg-slate-50",
    primary: "bg-blue-900",
    secondary: "bg-slate-700",
    accent: "amber-500",
    text: {
      primary: "text-blue-900",
      secondary: "text-slate-700",
      light: "text-white",
      muted: "text-slate-500",
    },
    button: {
      primary: {
        bg: "bg-blue-900",
        hover: "hover:bg-blue-800",
        text: "text-white",
      },
      secondary: {
        bg: "bg-white",
        hover: "hover:bg-slate-50",
        text: "text-blue-900",
        border: "border-blue-900",
      },
    },
    card: {
      bg: "bg-white",
      border: "border-slate-200",
      shadow: "shadow-lg",
    },
    nav: {
      bg: "bg-blue-900",
      text: "text-white",
    },
  },
  {
    name: "Charcoal Prestige",
    background: "bg-stone-50",
    primary: "bg-gray-900",
    secondary: "bg-stone-700",
    accent: "emerald-500",
    text: {
      primary: "text-gray-900",
      secondary: "text-stone-700",
      light: "text-white",
      muted: "text-stone-500",
    },
    button: {
      primary: {
        bg: "bg-gray-900",
        hover: "hover:bg-gray-800",
        text: "text-white",
      },
      secondary: {
        bg: "bg-white",
        hover: "hover:bg-stone-50",
        text: "text-gray-900",
        border: "border-gray-900",
      },
    },
    card: {
      bg: "bg-white",
      border: "border-stone-200",
      shadow: "shadow-lg",
    },
    nav: {
      bg: "bg-gray-900",
      text: "text-white",
    },
  },
  {
    name: "Burgundy Elite",
    background: "bg-red-50",
    primary: "bg-red-900",
    secondary: "bg-red-800",
    accent: "yellow-400",
    text: {
      primary: "text-red-900",
      secondary: "text-red-700",
      light: "text-white",
      muted: "text-red-400",
    },
    button: {
      primary: {
        bg: "bg-red-900",
        hover: "hover:bg-red-800",
        text: "text-white",
      },
      secondary: {
        bg: "bg-white",
        hover: "hover:bg-red-50",
        text: "text-red-900",
        border: "border-red-900",
      },
    },
    card: {
      bg: "bg-white",
      border: "border-red-200",
      shadow: "shadow-lg",
    },
    nav: {
      bg: "bg-red-900",
      text: "text-white",
    },
  },
];

export default formalThemeColors;
