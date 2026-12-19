// Extras only. The content is already in the page: node tools/build.mjs puts
// it there from site/content.json, so the page shows it without JavaScript,
// and search engines and AI agents read all of it.

// Light/dark theme toggle (moon in light mode, sun in dark mode).
// Keeps the choice only while the page is open: no cookies and nothing
// stored on the visitor's device.
const metaScheme = document.querySelector('meta[name="color-scheme"]');
const main = document.querySelector("main");
const bio = document.getElementById("bio");

if (metaScheme && main && bio) {
  const mediaDark = window.matchMedia("(prefers-color-scheme: dark)");
  let override = null; // null = follow system, "light", or "dark"

  const systemScheme = () => (mediaDark.matches ? "dark" : "light");
  const currentScheme = () => override ?? systemScheme();

  const bar = document.createElement("div");
  bar.className = "theme-bar";

  const button = document.createElement("button");
  button.type = "button";
  button.className = "theme-toggle";
  button.innerHTML = `
    <span class="theme-option-dark">
      <svg class="theme-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
      </svg>
      <span class="visually-hidden">Switch to dark mode</span>
    </span>
    <span class="theme-option-light">
      <svg class="theme-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
      </svg>
      <span class="visually-hidden">Switch to light mode</span>
    </span>
  `;

  const sync = () => {
    metaScheme.setAttribute("content", override ?? "light dark");
  };

  button.addEventListener("click", () => {
    const target = currentScheme() === "dark" ? "light" : "dark";
    override = target === systemScheme() ? null : target;
    sync();
  });

  mediaDark.addEventListener("change", () => {
    if (override === null) sync();
  });

  bar.append(button);
  main.insertBefore(bar, bio);
  sync();
}
