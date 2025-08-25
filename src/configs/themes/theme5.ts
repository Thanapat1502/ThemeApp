// Theme 5: Elegant Glass Color Configurations
export interface ElegantGlassThemeColors {
  name: string;
  backgroundImage: string;
  overlay: string;
  glass: {
    bg: string;
    border: string;
    shadow: string;
  };
  text: {
    primary: string;
    secondary: string;
    light: string;
    accent: string;
  };
  button: {
    primary: {
      bg: string;
      hover: string;
      text: string;
      border: string;
    };
    secondary: {
      bg: string;
      hover: string;
      text: string;
      border: string;
    };
  };
  accent: string;
  blur: string;
}

export const elegantGlassThemeColors: ElegantGlassThemeColors[] = [
  {
    name: "Midnight Elegance",
    backgroundImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop",
    overlay: "bg-slate-900/40",
    glass: {
      bg: "bg-white/10",
      border: "border-white/20",
      shadow: "shadow-2xl"
    },
    text: {
      primary: "text-white",
      secondary: "text-white/80",
      light: "text-white/60",
      accent: "text-blue-300"
    },
    button: {
      primary: {
        bg: "bg-white/20",
        hover: "hover:bg-white/30",
        text: "text-white",
        border: "border-white/30"
      },
      secondary: {
        bg: "bg-blue-500/20",
        hover: "hover:bg-blue-500/30",
        text: "text-blue-300",
        border: "border-blue-300/30"
      }
    },
    accent: "blue-300",
    blur: "backdrop-blur-xl"
  },
  {
    name: "Rose Gold Luxury",
    backgroundImage: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&h=1080&fit=crop",
    overlay: "bg-rose-900/40",
    glass: {
      bg: "bg-white/10",
      border: "border-rose-200/20",
      shadow: "shadow-2xl"
    },
    text: {
      primary: "text-white",
      secondary: "text-rose-100/80",
      light: "text-rose-100/60",
      accent: "text-rose-300"
    },
    button: {
      primary: {
        bg: "bg-rose-500/20",
        hover: "hover:bg-rose-500/30",
        text: "text-white",
        border: "border-rose-300/30"
      },
      secondary: {
        bg: "bg-white/20",
        hover: "hover:bg-white/30",
        text: "text-rose-300",
        border: "border-white/30"
      }
    },
    accent: "rose-300",
    blur: "backdrop-blur-xl"
  },
  {
    name: "Emerald Sophistication",
    backgroundImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop",
    overlay: "bg-emerald-900/40",
    glass: {
      bg: "bg-white/10",
      border: "border-emerald-200/20",
      shadow: "shadow-2xl"
    },
    text: {
      primary: "text-white",
      secondary: "text-emerald-100/80",
      light: "text-emerald-100/60",
      accent: "text-emerald-300"
    },
    button: {
      primary: {
        bg: "bg-emerald-500/20",
        hover: "hover:bg-emerald-500/30",
        text: "text-white",
        border: "border-emerald-300/30"
      },
      secondary: {
        bg: "bg-white/20",
        hover: "hover:bg-white/30",
        text: "text-emerald-300",
        border: "border-white/30"
      }
    },
    accent: "emerald-300",
    blur: "backdrop-blur-xl"
  },
  {
    name: "Amethyst Dreams",
    backgroundImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop",
    overlay: "bg-purple-900/40",
    glass: {
      bg: "bg-white/10",
      border: "border-purple-200/20",
      shadow: "shadow-2xl"
    },
    text: {
      primary: "text-white",
      secondary: "text-purple-100/80",
      light: "text-purple-100/60",
      accent: "text-purple-300"
    },
    button: {
      primary: {
        bg: "bg-purple-500/20",
        hover: "hover:bg-purple-500/30",
        text: "text-white",
        border: "border-purple-300/30"
      },
      secondary: {
        bg: "bg-white/20",
        hover: "hover:bg-white/30",
        text: "text-purple-300",
        border: "border-white/30"
      }
    },
    accent: "purple-300",
    blur: "backdrop-blur-xl"
  }
];

export default elegantGlassThemeColors;
