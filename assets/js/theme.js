// theme.js
// =========================================================
// Simple Theme Toggle
// - Toggles between light/dark theme
// - Persists user preference in localStorage
// - Updates icon (moon/sun) depending on theme
// =========================================================

export function initThemeToggle() {
    const themeButton = document.getElementById("theme-button");
    const themeIcon = themeButton.querySelector("i");
    const DARK_CLASS = "dark-theme";
    const STORAGE_KEY = "selected-theme";

    // Restore saved preference from localStorage
    if (localStorage.getItem(STORAGE_KEY) === "dark") {
        document.body.classList.add(DARK_CLASS);
        themeIcon.className = "ri-sun-line"; // show sun icon if dark mode is active
    }

    // Toggle theme on button click
    themeButton.addEventListener("click", () => {
        const isDark = document.body.classList.toggle(DARK_CLASS);

        // Save current preference in localStorage
        localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");

        // Update icon depending on theme
        themeIcon.className = isDark ? "ri-sun-line" : "ri-moon-line";
    });
}