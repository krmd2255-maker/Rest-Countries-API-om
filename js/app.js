


import { getCountries } from "./api.js";

// Get HTML Elements
const countriesContainer = document.getElementById("countries-container");
const loadingMessage = document.getElementById("loading-message");
const errorMessage = document.getElementById("error-message");
const noResultsMessage = document.getElementById("no-results-message");

// Format Population

function formatPopulation(population) {
    if (population === null || population === undefined) {
        return "Not available";
    }


  
        return new Intl.NumberFormat("en-US").format(population);
}
 
// Get Capital City



function getCapital(country) {
    if (!Array.isArray(country.capitals) || country.capitals.length === 0) {
        return "Not available";
    }

    return country.capitals
        .map(capital => capital.name)
        .filter(Boolean)
        .join(", ") || "Not available";
}

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 
// Create Country Card
function createCountryCard(country) {
    const article = document.createElement("article");
    article.className = "country-card";

    const link = document.createElement("a");
    link.className = "country-card-link";

    const countryCode = country.codes?.alpha_2;

    if (countryCode) {
        link.href = `./country.html?code=${encodeURIComponent(countryCode)}`;
    } else {
        link.href = "./country.html";
    }

    const flagUrl = country.flag?.url_svg || country.flag?.url_png;

    if (flagUrl) {
        const flagImage = document.createElement("img");

        flagImage.src = flagUrl;
        flagImage.alt = `${country.names?.common || "Country"} flag`;
        flagImage.loading = "lazy";

        link.appendChild(flagImage);

    } else {
        const flagEmoji = document.createElement("div");

        flagEmoji.className = "country-flag-emoji";
        flagEmoji.textContent = country.flag?.emoji || "🏳";
        flagEmoji.setAttribute("aria-hidden", "true");

        link.appendChild(flagEmoji);
    }

    const content = document.createElement("div");
    content.className = "country-card-content";

    const heading = document.createElement("h2");
    heading.textContent = country.names?.common || "Unknown country";

    const populationParagraph = document.createElement("p");

    const populationLabel = document.createElement("strong");
    populationLabel.textContent = "Population: ";

    populationParagraph.appendChild(populationLabel);
    populationParagraph.append(
        document.createTextNode(formatPopulation(country.population))
    );

    const regionParagraph = document.createElement("p");

    const regionLabel = document.createElement("strong");
    regionLabel.textContent = "Region: ";

    regionParagraph.appendChild(regionLabel);
    regionParagraph.append(
        document.createTextNode(country.region || "Not available")
    );

    const capitalParagraph = document.createElement("p");

    const capitalLabel = document.createElement("strong");
    capitalLabel.textContent = "Capital: ";

    capitalParagraph.appendChild(capitalLabel);
    capitalParagraph.append(
        document.createTextNode(getCapital(country))
    );

    content.appendChild(heading);
    content.appendChild(populationParagraph);
    content.appendChild(regionParagraph);
    content.appendChild(capitalParagraph);

    link.appendChild(content);
    article.appendChild(link);

    return article;
}


//  Display All Country Cards

function displayCountries(countries) {
    countriesContainer.replaceChildren();

    if (countries.length === 0) {
        noResultsMessage.hidden = false;
        return;
    }

    noResultsMessage.hidden = true;

    const fragment = document.createDocumentFragment();

    countries.forEach(country => {
        const countryCard = createCountryCard(country);
        fragment.appendChild(countryCard);
    });

    countriesContainer.appendChild(fragment);
}


// -----
//  Search and Filter Countries
//----- 
//  This function filters the list of countries based on the search input and selected region.


function filterCountries() {

    // Get the text entered by the user.
    const searchTerm = searchInput.value.trim().toLowerCase();

    // Get the selected region.
    const selectedRegion = regionFilter.value;

    // Filter the complete country list.
    const filteredCountries = allCountries.filter(country => {

        // Get the country name.
        const countryName = country.names?.common || "";

        // Check whether the country name matches the search.
        const matchesSearch = countryName
            .toLowerCase()
            .includes(searchTerm);

        // Check whether the country belongs to the selected region.
        const matchesRegion =
            selectedRegion === "all" ||
            country.region === selectedRegion;

        // Both conditions must be true.
        return matchesSearch && matchesRegion;
    });

    // Display only the matching countries.
    displayCountries(filteredCountries);

    console.log(
        `Displayed ${filteredCountries.length} of ${allCountries.length} countries.`
    );
}



// --------
// Set up Search and Filter

// -------

// Search as the user types.
searchInput.addEventListener("input", filterCountries);

// Filter when the user selects a region.
regionFilter.addEventListener("change", filterCountries);



// Initialize The Application 

async function initializeApp() {
    try {
        loadingMessage.hidden = false;
        errorMessage.hidden = true;
        noResultsMessage.hidden = true;

        const countries = await getCountries();

        console.log(`Successfully loaded ${countries.length} countries.`);

        displayCountries(countries);

    } catch (error) {
        console.error("Application error:", error);

        errorMessage.textContent =
            "Unable to load country information. Please try again later.";

        errorMessage.hidden = false;

    } finally {
        loadingMessage.hidden = true;
    }
}

// Start The Application

initializeApp();



