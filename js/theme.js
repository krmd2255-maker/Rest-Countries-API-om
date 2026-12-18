



const THEME_STORAGE_KEY = "rest-countries-theme";

/**
 * Apply the selected theme to the page.
 */
function applyTheme(theme) {
    const isDark = theme === "dark";

    document.body.classList.toggle("dark-theme", isDark);

    const themeIcon = document.getElementById("theme-icon");
    const themeLabel = document.getElementById("theme-label");
    const themeButton = document.getElementById("theme-toggle");

    if (themeIcon) {
        themeIcon.textContent = isDark ? "☀" : "☾";
    }

    if (themeLabel) {
        themeLabel.textContent = isDark ? "Light Mode" : "Dark Mode";
    }

    if (themeButton) {
        themeButton.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
    }
}

/**
 * Initialize the theme and attach the toggle event.
 */
export function initializeTheme() {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    const initialTheme =
        savedTheme === "dark" ? "dark" : "light";

    applyTheme(initialTheme);

    const themeButton = document.getElementById("theme-toggle");

    if (themeButton) {
        themeButton.addEventListener("click", () => {
            const isDarkMode =
                document.body.classList.contains("dark-theme");

            const newTheme = isDarkMode ? "light" : "dark";

            applyTheme(newTheme);

            localStorage.setItem(THEME_STORAGE_KEY, newTheme);
        });
    }
}
