/* Shared by all pages: header height + light/dark theme toggle */
const headerEl = document.querySelector(".header");

function updateHeaderHeight(){
  if (!headerEl) return;
  const h = Math.ceil(headerEl.getBoundingClientRect().height);
  document.documentElement.style.setProperty("--headerH", h + "px");
}

// Initial measure and keep in sync
updateHeaderHeight();
window.addEventListener("resize", updateHeaderHeight);

if (document.fonts && document.fonts.ready){
  document.fonts.ready.then(updateHeaderHeight);
}

const root = document.documentElement;
const btn = document.getElementById("themeToggle");
const label = btn.querySelector(".themeLabel");
const icon = btn.querySelector(".themeIcon");

function systemPref(){
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function applyTheme(mode){
  // mode can be "light", "dark", or null for system
  if (mode === "light" || mode === "dark"){
    root.setAttribute("data-theme", mode);
  } else {
    root.removeAttribute("data-theme");
    mode = systemPref();
  }

  if (mode === "light"){
    label.textContent = "Light";
    icon.textContent = "☀";
  } else {
    label.textContent = "Dark";
    icon.textContent = "☾";
  }
}

const saved = localStorage.getItem("theme");
applyTheme(saved === "light" || saved === "dark" ? saved : null);

btn.addEventListener("click", () => {
  const current = root.getAttribute("data-theme") || systemPref();
  const next = current === "light" ? "dark" : "light";
  localStorage.setItem("theme", next);
  applyTheme(next);
});
