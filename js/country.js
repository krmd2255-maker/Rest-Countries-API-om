

// This file contains utility functions related to country data.
// For example, functions to get the capital of a country, format population numbers, etc.


// 1 Get HTML Elements

const loadingMessage = document.getElementById("country-loading");
const errorMessage = document.getElementById("country-error");
const countryDetails = document.getElementById("country-details");

const countryFlag = document.getElementById("country-flag");
const countryName = document.getElementById("country-name");

const nativeName = document.getElementById("country-native-name");
const population = document.getElementById("population");
const region = document.getElementById("region");
const subRegion = document.getElementById("sub-region");
const capital = document.getElementById("capital");

const topLevelDomain = document.getElementById("top-level-domain");
const currencies = document.getElementById("currencies");

const languages = document.getElementById("languages");
const borderCountries = document.getElementById("border-countries");



// 2 Format Population

function formatPopulation(value) {

    if(value === null || value === undefined) {
        return "Not available";
    }

      return new Intl.NumberFormat("en-US").format(value);

}
      



// --- 3 Get Native Name ---- 


function getNativeName(country) {

    const nativeNames = country.names?.native;

    if (!nativeNames || typeof nativeNames !== "object") {
        return "Not available";
    }

    // Get the first available native name.
    const firstNativeName = Object.values(nativeNames)[0];

    return firstNativeName?.common || "Not available";
}

// ----4 Get Capital City

function getCapital(country) {

    if (!Array.isArray(country.capitals) || country.capitals.length === 0) {
        return "Not available";
    }

    return country.capitals
        .map(item => item.name)
        .filter(Boolean)
        .join(", ") || "Not available";
}


// --- 5  GET CURRENCIES  ------


function getCurrencies(country) {

    if (!Array.isArray(country.currencies) || country.currencies.length === 0) {
        return "Not available";
    }

    return country.currencies
        .map(currency => {

            const name = currency.name || "Unknown currency";
            const symbol = currency.symbol ? ` (${currency.symbol})` : "";

            return `${name}${symbol}`;

        })
        .join(", ");
}



// -----  6   Get Languages -----


function getLanguages(country) {

    if (!Array.isArray(country.languages) || country.languages.length === 0) {
        return "Not available";
    }

    return country.languages
        .map(language => language.name)
        .filter(Boolean)
        .join(", ") || "Not available";
}



// ---- 7 Get Top-Level Domain ------

function getTopLevelDomain(country) {

    if (!Array.isArray(country.tlds) || country.tlds.length === 0) {
        return "Not available";
    }

    return country.tlds.join(", ");
}



//
// ----- 8 Display Border Countries  ----


function displayBorderCountries(country, allCountries) {

    // Clear any previous border-country links.
    borderCountries.replaceChildren();

    // Check whether the country has any land borders.
    if (!Array.isArray(country.borders) || country.borders.length === 0) {

        borderCountries.textContent = "No bordering countries";

        return;
    }

    // Find each bordering country using its three-letter code.
    country.borders.forEach(borderCode => {

        const borderingCountry = allCountries.find(item =>
            item.codes?.alpha_3 === borderCode
        );

        // Skip a border code if no matching country is found.
        if (!borderingCountry) {
            return;
        }

        // Create a link to the bordering country's details page.
        const borderLink = document.createElement("a");

        borderLink.className = "border-country-button";

        borderLink.textContent = borderingCountry.names?.common || borderCode;

        borderLink.href =
            `./country.html?code=${encodeURIComponent(borderingCountry.codes.alpha_2)}`;

        borderCountries.appendChild(borderLink);
    });

    // Handle the situation where none of the border codes matched.
    if (borderCountries.children.length === 0) {
        borderCountries.textContent = "Border information unavailable";
    }
}




// 9 -  Display Country Details -----


function displayCountryDetails(country, allCountries) {

    // Country flag.
    const flagUrl = country.flag?.url_svg || country.flag?.url_png;

    if (flagUrl) {

        countryFlag.src = flagUrl;
        countryFlag.alt = `${country.names?.common || "Country"} flag`;
        countryFlag.hidden = false;

    } else {

        countryFlag.removeAttribute("src");
        countryFlag.alt = "";
        countryFlag.hidden = true;
    }

    // Country name.
    countryName.textContent = country.names?.common || "Unknown country";

    // Country information.
    nativeName.textContent = getNativeName(country);

    population.textContent = formatPopulation(country.population);

    region.textContent = country.region || "Not available";

    subRegion.textContent = country.subregion || "Not available";

    capital.textContent = getCapital(country);

    topLevelDomain.textContent = getTopLevelDomain(country);

    currencies.textContent = getCurrencies(country);

    languages.textContent = getLanguages(country);

    // Border countries.
    displayBorderCountries(country, allCountries);

    // Show the completed country details section.
    countryDetails.hidden = false;
}


// 10 --- PAGE  Initialize The Country Detail Page ---


async function initializeCountryPage() {

    try {

        loadingMessage.hidden = false;
        errorMessage.hidden = true;
        countryDetails.hidden = true;

        // Read the country code from the page URL.
        const urlParameters = new URLSearchParams(window.location.search);

        const countryCode = urlParameters.get("code");

        // Check whether a country code was supplied.
        if (!countryCode) {
            throw new Error("No country code was provided in the URL.");
        }

        // Retrieve country data from the API.
        const allCountries = await getCountries();

        // Find the selected country using its two-letter code.
        const selectedCountry = allCountries.find(country =>
            country.codes?.alpha_2?.toUpperCase() === countryCode.toUpperCase()
        );

        // Check whether the country exists.
        if (!selectedCountry) {
            throw new Error(`Country not found: ${countryCode}`);
        }

        // Display the selected country's information.
        displayCountryDetails(selectedCountry, allCountries);

        console.log(
            `Successfully displayed ${selectedCountry.names.common}.`
        );

    } catch (error) {

        console.error("Country details error:", error);

        errorMessage.textContent =
            "Unable to load this country's information. Please try again.";

        errorMessage.hidden = false;

    } finally {

        loadingMessage.hidden = true;
    }
}


// Start the Country Detail Page

initializeCountryPage();

