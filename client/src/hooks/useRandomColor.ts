import { useState } from "react";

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
