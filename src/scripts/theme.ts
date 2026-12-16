type Theme = "light" | "dark";

function currentTheme(root: HTMLElement): Theme {
  return root.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function syncButton(root: HTMLElement, btn: HTMLButtonElement): void {
  const light = btn.dataset.labelLight || "Light";
  const dark = btn.dataset.labelDark || "Dark";
  const theme = currentTheme(root);
  // Button offers the opposite theme.
  btn.setAttribute("aria-label", theme === "dark" ? light : dark);
  btn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
  btn.dataset.theme = theme;
}

function setTheme(
  root: HTMLElement,
  btn: HTMLButtonElement,
  theme: Theme,
): void {
  root.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* ignore quota / private mode */
  }
  syncButton(root, btn);
}

export function initThemeToggle(): void {
  const root = document.documentElement;
  const btn = document.querySelector("[data-theme-toggle]");
  if (!(btn instanceof HTMLButtonElement)) return;

  syncButton(root, btn);
  btn.addEventListener("click", () => {
    setTheme(root, btn, currentTheme(root) === "dark" ? "light" : "dark");
  });
}

initThemeToggle();
