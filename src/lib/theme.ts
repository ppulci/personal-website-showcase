export const THEME_STORAGE_KEY = "theme";

/**
 * Runs in <head> before first paint. If the visitor picked a theme with the toggle,
 * apply it; otherwise leave <html> alone so the CSS follows the system setting.
 *
 * Keep this string byte-for-byte stable: the Content Security Policy allows it by hash.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
