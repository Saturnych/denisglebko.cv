/** FOUC boot: inlined into <head> before paint (see BaseLayout). */
try {
  const theme = localStorage.getItem("theme");
  if (theme === "light" || theme === "dark") {
    document.documentElement.setAttribute("data-theme", theme);
  }
} catch {
  /* ignore */
}
