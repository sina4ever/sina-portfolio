export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

/** Runs before paint so the saved theme is applied without a flash. */
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;}}catch(e){}})();`;
