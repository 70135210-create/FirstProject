// src/constants/themeConstants.js
// Theme constants for dark/light mode persistence

export const THEME_KEY = "bookvault_theme";
export const THEMES = {
  DARK: "dark",
  LIGHT: "light",
};

export const getStoredTheme = () => {
  return localStorage.getItem(THEME_KEY) || THEMES.LIGHT;
};

export const storeTheme = (theme) => {
  localStorage.setItem(THEME_KEY, theme);
};

export const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  storeTheme(theme);
};
