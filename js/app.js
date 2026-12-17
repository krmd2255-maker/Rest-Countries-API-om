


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

