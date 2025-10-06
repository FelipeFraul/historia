import { useEffect, useState } from "react";

export interface ColorTheme {
  bg: string;
  navbar: string;
}

const colorThemes: ColorTheme[] = [
  {
    bg: "bg-gradient-to-br from-sky-400 to-sky-500",
    navbar: "bg-sky-500",
  },
  {
    bg: "bg-gradient-to-br from-orange-400 via-yellow-400 to-orange-500",
    navbar: "bg-orange-500",
  },
  {
    bg: "bg-gradient-to-br from-emerald-500 via-green-500 to-emerald-600",
    navbar: "bg-emerald-500",
  },
  {
    bg: "bg-gradient-to-br from-red-500 via-orange-500 to-red-600",
    navbar: "bg-red-500",
  },
  {
    bg: "bg-gradient-to-br from-purple-600 via-violet-600 to-purple-700",
    navbar: "bg-purple-600",
  },
  {
    bg: "bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600",
    navbar: "bg-yellow-500",
  },
  {
    bg: "bg-gradient-to-br from-cyan-500 via-teal-500 to-cyan-600",
    navbar: "bg-cyan-600",
  },
];

export function useRandomColor(): ColorTheme {
  const [colorTheme, setColorTheme] = useState<ColorTheme>(() => {
    const stored = sessionStorage.getItem("colorTheme");
    if (stored) {
      return JSON.parse(stored);
    }
    const randomTheme = colorThemes[Math.floor(Math.random() * colorThemes.length)];
    return randomTheme;
  });

  useEffect(() => {
    sessionStorage.setItem("colorTheme", JSON.stringify(colorTheme));
  }, [colorTheme]);

  return colorTheme;
}
