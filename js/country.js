

import { getCountries } from "./api.js";
import { initializeTheme } from "./theme.js";

// =========================================
// 1. HTML ELEMENTS
// =========================================

const countryStatus = document.getElementById("country-status");
const countryDetails = document.getElementById("country-details");

const countryFlag = document.getElementById("country-flag");
const countryName = document.getElementById("country-name");

const nativeName = document.getElementById("native-name");
const population = document.getElementById("population");
const region = document.getElementById("region");
const subRegion = document.getElementById("sub-region");
const capital = document.getElementById("capital");

const topLevelDomain = document.getElementById("top-level-domain");
const currencies = document.getElementById("currencies");
const languages = document.getElementById("languages");

const borderCountries = document.getElementById("border-countries");

// =========================================
// 2. GET COUNTRY CODE FROM URL
// =========================================

const urlParameters = new URLSearchParams(window.location.search);

const countryCode = urlParameters.get("code");

// =========================================
// 3. HELPER FUNCTIONS
// =========================================

function getCountryName(country) {
    return (
        country.names?.common ||
        country.name?.common ||
        country.name ||
        "Unknown Country"
    );
}

function getCountryCode(country) {
    return (
        country.codes?.alpha_2 ||
        country.cca2 ||
        ""
    );
}

function getFlagUrl(country) {
    return (
        country.flag?.url_svg ||
        country.flag?.url_png ||
        country.flags?.svg ||
        country.flags?.png ||
        ""
    );
}

function formatPopulation(value) {
    if (value === undefined || value === null) {
        return "N/A";
    }

    return Number(value).toLocaleString();
}

function getCapital(country) {
    const value = country.capitals || country.capital;

    if (!value) {
        return "N/A";
    }

    if (Array.isArray(value)) {
        return value
            .map(item => typeof item === "string" ? item : item.name)
            .filter(Boolean)
            .join(", ") || "N/A";
    }

    return typeof value === "string"
        ? value
        : value.name || "N/A";
}

/**
 * Get a native country name.
 */
function getNativeName(country) {
    const nativeNames = country.names?.native;

    if (!nativeNames) {
        return country.name?.nativeName
            ? Object.values(country.name.nativeName)
                .map(item => item.common)
                .filter(Boolean)
                .join(", ")
            : "N/A";
    }

    if (Array.isArray(nativeNames)) {
        return nativeNames
            .map(item => item.common || item.name)
            .filter(Boolean)
            .join(", ") || "N/A";
    }

    if (typeof nativeNames === "object") {
        return Object.values(nativeNames)
            .map(item => {
                if (typeof item === "string") {
                    return item;
                }

                return item.common || item.name || "";
            })
            .filter(Boolean)
            .join(", ") || "N/A";
    }

    return String(nativeNames);
}

/**
 * Convert currencies into readable text.
 */
function getCurrencies(country) {
    const value = country.currencies;

    if (!value) {
        return "N/A";
    }

    if (Array.isArray(value)) {
        return value
            .map(item => {
                if (typeof item === "string") {
                    return item;
                }

                return item.name || item.code || "";
            })
            .filter(Boolean)
            .join(", ") || "N/A";
    }

    if (typeof value === "object") {
        return Object.values(value)
            .map(item => {
                if (typeof item === "string") {
                    return item;
                }

                return item.name || item.code || "";
            })
            .filter(Boolean)
            .join(", ") || "N/A";
    }

    return String(value);
}

/**
 * Convert languages into readable text.
 */
function getLanguages(country) {
    const value = country.languages;

    if (!value) {
        return "N/A";
    }

    if (Array.isArray(value)) {
        return value
            .map(item => typeof item === "string" ? item : item.name)
            .filter(Boolean)
            .join(", ") || "N/A";
    }

    if (typeof value === "object") {
        return Object.values(value)
            .map(item => typeof item === "string" ? item : item.name)
            .filter(Boolean)
            .join(", ") || "N/A";
    }

    return String(value);
}

/**
 * Get top-level domains.
 */
function getTopLevelDomains(country) {
    const value = country.top_level_domains || country.tld;

    if (!value) {
        return "N/A";
    }

    if (Array.isArray(value)) {
        return value
            .map(item => typeof item === "string" ? item : item.name)
            .filter(Boolean)
            .join(", ") || "N/A";
    }

    return String(value);
}

/**
 * Get the border-country codes.
 */
function getBorderCodes(country) {
    const borders = country.borders || [];

    if (!Array.isArray(borders)) {
        return [];
    }

    return borders
        .map(border => {
            if (typeof border === "string") {
                return border;
            }

            return border.alpha_2 || border.code || border.cca2 || "";
        })
        .filter(Boolean);
}

// =========================================
// 4. DISPLAY COUNTRY INFORMATION
// =========================================

function displayCountry(country, countries) {
    const name = getCountryName(country);
    const flagUrl = getFlagUrl(country);

    countryFlag.src = flagUrl;
    countryFlag.alt = `Flag of ${name}`;

    countryName.textContent = name;

    nativeName.textContent = getNativeName(country);

    population.textContent = formatPopulation(country.population);

    region.textContent = country.region || "N/A";

    subRegion.textContent =
        country.sub_region ||
        country.subregion ||
        country.subRegion ||
        "N/A";

    capital.textContent = getCapital(country);

    topLevelDomain.textContent = getTopLevelDomains(country);

    currencies.textContent = getCurrencies(country);

    languages.textContent = getLanguages(country);

    displayBorderCountries(country, countries);

    countryDetails.hidden = false;
    countryStatus.textContent = "";
}

// =========================================
// 5. DISPLAY BORDER COUNTRIES
// =========================================

function displayBorderCountries(country, countries) {
    borderCountries.replaceChildren();

    const borderCodes = getBorderCodes(country);

    if (borderCodes.length === 0) {
        const message = document.createElement("span");

        message.className = "no-borders";
        message.textContent = "No border countries";

        borderCountries.appendChild(message);

        return;
    }

    borderCodes.forEach(code => {
        const neighboringCountry = countries.find(item => {
            return getCountryCode(item).toUpperCase() === code.toUpperCase();
        });

        if (!neighboringCountry) {
            return;
        }

        const link = document.createElement("a");

        link.className = "border-country-link";

        link.href = `country.html?code=${encodeURIComponent(
            getCountryCode(neighboringCountry)
        )}`;

        link.textContent = getCountryName(neighboringCountry);

        borderCountries.appendChild(link);
    });

    if (borderCountries.children.length === 0) {
        const message = document.createElement("span");

        message.className = "no-borders";
        message.textContent = "Border country information unavailable";

        borderCountries.appendChild(message);
    }
}

// =========================================
// 6. LOAD SELECTED COUNTRY
// =========================================

async function loadCountryDetails() {
    try {
        if (!countryCode) {
            throw new Error("No country code was provided in the URL.");
        }

        countryStatus.textContent = "Loading country details...";

        const countries = await getCountries();

        const selectedCountry = countries.find(country => {
            return getCountryCode(country).toUpperCase() ===
                countryCode.toUpperCase();
        });

        if (!selectedCountry) {
            throw new Error(`Country not found for code: ${countryCode}`);
        }

        displayCountry(selectedCountry, countries);

    } catch (error) {
        console.error("Unable to load country details:", error);

        countryStatus.textContent =
            "Unable to load country details. Please check the country code and try again.";

        countryStatus.classList.add("error");
    }
}

// =========================================
// 7. INITIALIZE COUNTRY PAGE
// =========================================

initializeTheme();
loadCountryDetails();
