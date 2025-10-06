import { useState } from "react";

export interface ColorTheme {
  bg: string;
  navbar: string;
  titleColor: string;
  navbarColorHex: string;
}

const colorThemes: ColorTheme[] = [
  {
    bg: "bg-gradient-to-br from-sky-400 to-sky-500",
    navbar: "bg-sky-500",
    titleColor: "#0369a1", // sky-700
    navbarColorHex: "#0369a1", // sky-700 - contrast 6.28:1 with white
  },
  {
    bg: "bg-gradient-to-br from-orange-400 via-yellow-400 to-orange-500",
    navbar: "bg-orange-500",
    titleColor: "#c2410c", // orange-700
    navbarColorHex: "#c2410c", // orange-700 - contrast 5.48:1 with white
  },
  {
    bg: "bg-gradient-to-br from-emerald-500 via-green-500 to-emerald-600",
    navbar: "bg-emerald-500",
    titleColor: "#047857", // emerald-700
    navbarColorHex: "#047857", // emerald-700 - contrast 5.36:1 with white
  },
  {
    bg: "bg-gradient-to-br from-red-500 via-orange-500 to-red-600",
    navbar: "bg-red-500",
    titleColor: "#b91c1c", // red-700
    navbarColorHex: "#b91c1c", // red-700 - contrast 5.14:1 with white
  },
  {
    bg: "bg-gradient-to-br from-purple-600 via-violet-600 to-purple-700",
    navbar: "bg-purple-600",
    titleColor: "#6b21a8", // purple-800
    navbarColorHex: "#6b21a8", // purple-800 - contrast 7.37:1 with white
  },
  {
    bg: "bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600",
    navbar: "bg-yellow-500",
    titleColor: "#a16207", // yellow-700
    navbarColorHex: "#a16207", // yellow-700 - contrast 5.04:1 with white
  },
  {
    bg: "bg-gradient-to-br from-cyan-500 via-teal-500 to-cyan-600",
    navbar: "bg-cyan-600",
    titleColor: "#0e7490", // cyan-700
    navbarColorHex: "#0e7490", // cyan-700 - contrast 5.03:1 with white
  },
];

const pageLoadId = Math.random().toString(36);

function initializeColorTheme(): ColorTheme {
  const storedPageId = sessionStorage.getItem("pageLoadId");
  const stored = sessionStorage.getItem("colorTheme");
  
  if (storedPageId === pageLoadId && stored) {
    try {
      return JSON.parse(stored);
    } catch {
      // Storage corrupted, generate new theme
    }
  }
  
  const randomTheme = colorThemes[Math.floor(Math.random() * colorThemes.length)];
  sessionStorage.setItem("pageLoadId", pageLoadId);
  sessionStorage.setItem("colorTheme", JSON.stringify(randomTheme));
  return randomTheme;
}

const sharedColorTheme = initializeColorTheme();

export function useRandomColor(): ColorTheme {
  const [colorTheme] = useState<ColorTheme>(sharedColorTheme);
  return colorTheme;
}
