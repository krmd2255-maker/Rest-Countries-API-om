


import { getCountries } from "./api.js";
import { initializeTheme } from "./theme.js";

// =========================================
// 1. HTML ELEMENTS
// =========================================

const countriesContainer = document.getElementById("countries-container");
const searchInput = document.getElementById("country-search");
const regionFilter = document.getElementById("region-filter");
const statusMessage = document.getElementById("status-message");

// Store all countries retrieved from the API.
let allCountries = [];

// =========================================
// 2. HELPER FUNCTIONS
// =========================================

/**
 * Get the common country name.
 */
function getCountryName(country) {
    return (
        country.names?.common ||
        country.name?.common ||
        country.name ||
        "Unknown Country"
    );
}

/**
 * Get the two-letter country code.
 */



function getCountryCode(country) {
    return (
        country.alpha2Code ||
        country.codes?.alpha_2 ||
        country.cca2 ||
        ""
    );
}




/**
 * Get the country flag URL.
 */
function getFlagUrl(country) {
    return (
        country.flag?.url_svg ||
        country.flag?.url_png ||
        country.flags?.svg ||
        country.flags?.png ||
        ""
    );
}

/**
 * Get the capital city.
 */
function getCapital(country) {
    const capital = country.capitals || country.capital;

    if (!capital) {
        return "N/A";
    }

    if (Array.isArray(capital)) {
        return capital
            .map(item => typeof item === "string" ? item : item.name)
            .filter(Boolean)
            .join(", ") || "N/A";
    }

    return typeof capital === "string"
        ? capital
        : capital.name || "N/A";
}

/**
 * Format population with commas.
 */
function formatPopulation(population) {
    if (population === undefined || population === null) {
        return "N/A";
    }

    return Number(population).toLocaleString();
}

// =========================================
// 3. CREATE A COUNTRY CARD
// =========================================

function createCountryCard(country) {
    const name = getCountryName(country);
    const code = getCountryCode(country);
    const flagUrl = getFlagUrl(country);

    const card = document.createElement("article");
    card.className = "country-card";

    const link = document.createElement("a");
    link.className = "country-card-link";

    link.href = `country.html?code=${encodeURIComponent(code)}`;

    const image = document.createElement("img");

    image.src = flagUrl;
    image.alt = `Flag of ${name}`;
    image.loading = "lazy";

    const content = document.createElement("div");
    content.className = "country-card-content";

    const heading = document.createElement("h2");
    heading.textContent = name;

    const population = document.createElement("p");
    population.innerHTML = "";
    population.append("Population: ");

    const populationValue = document.createElement("strong");
    populationValue.textContent = formatPopulation(country.population);

    population.appendChild(populationValue);

    const region = document.createElement("p");
    region.append("Region: ");

    const regionValue = document.createElement("strong");
    regionValue.textContent = country.region || "N/A";

    region.appendChild(regionValue);

    const capital = document.createElement("p");
    capital.append("Capital: ");

    const capitalValue = document.createElement("strong");
    capitalValue.textContent = getCapital(country);

    capital.appendChild(capitalValue);

    content.append(
        heading,
        population,
        region,
        capital
    );

    link.append(image, content);
    card.appendChild(link);

    return card;
}

// =========================================
// 4. DISPLAY COUNTRY CARDS
// =========================================

function displayCountries(countries) {
    countriesContainer.replaceChildren();

    if (countries.length === 0) {
        statusMessage.textContent = "No countries found.";
        return;
    }

    statusMessage.textContent = `Showing ${countries.length} countries.`;

    const fragment = document.createDocumentFragment();

    countries.forEach(country => {
        fragment.appendChild(createCountryCard(country));
    });

    countriesContainer.appendChild(fragment);
}

// =========================================
// 5. SEARCH AND REGION FILTERING
// =========================================

function filterCountries() {
    const searchText = searchInput.value.trim().toLowerCase();
    const selectedRegion = regionFilter.value;

    const filteredCountries = allCountries.filter(country => {
        const countryName = getCountryName(country).toLowerCase();

        const matchesSearch = countryName.includes(searchText);

        const matchesRegion =
            !selectedRegion || country.region === selectedRegion;

        return matchesSearch && matchesRegion;
    });

    displayCountries(filteredCountries);
}

// =========================================
// 6. LOAD COUNTRIES
// =========================================

async function loadCountries() {
    try {
        statusMessage.textContent = "Loading countries...";

        allCountries = await getCountries();

        if (!Array.isArray(allCountries) || allCountries.length === 0) {
            throw new Error("No country records were returned.");
        }

        filterCountries();

    } catch (error) {
        console.error("Unable to load countries:", error);

        statusMessage.textContent =
            "Unable to load countries. Please check your API key and connection.";

        statusMessage.classList.add("error");
    }
}

// =========================================
// 7. EVENT LISTENERS
// =========================================

searchInput.addEventListener("input", filterCountries);

regionFilter.addEventListener("change", filterCountries);

// =========================================
// 8. INITIALIZE APPLICATION
// =========================================

initializeTheme();
loadCountries();
