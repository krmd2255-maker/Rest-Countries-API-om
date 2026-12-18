


const API_URL = "https://api.restcountries.com/countries/v5";

// Replace this placeholder with your own REST Countries API key.
const API_KEY = "rc_live_ebf01470965846429cd12d5cc5228fe1";

const PAGE_SIZE = 100;

/**
 * Retrieve one page of countries from the API.
 */
async function fetchCountryPage(offset) {
    const url = new URL(API_URL);

    url.searchParams.set("limit", PAGE_SIZE);
    url.searchParams.set("offset", offset);

    const response = await fetch(url, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${API_KEY}`,
            "Accept": "application/json"
        }
    });

    if (!response.ok) {
        throw new Error(
            `API request failed: ${response.status} ${response.statusText}`
        );
    }

    const result = await response.json();

    if (!result.data || !Array.isArray(result.data.objects)) {
        throw new Error("The API returned an unexpected response structure.");
    }

    return {
        countries: result.data.objects,
        metadata: result.data.meta
    };
}

/**
 * Retrieve all countries using pagination.
 */
async function fetchAllCountries() {
    const allCountries = [];

    let offset = 0;
    let hasMore = true;

    while (hasMore) {
        const page = await fetchCountryPage(offset);

        allCountries.push(...page.countries);

        hasMore = Boolean(page.metadata?.more);

        offset += PAGE_SIZE;
    }

    return allCountries;
}

/**
 * Load the local JSON file if the API is unavailable.
 *
 * This fallback expects data.json to be in the project root.
 */
async function fetchLocalCountries() {
    const response = await fetch("../data.json");

    if (!response.ok) {
        throw new Error("Could not load the local country data.");
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
        throw new Error("The local country data is not an array.");
    }

    return data;
}

/**
 * Public function used by app.js and country.js.
 */
export async function getCountries() {
    try {
        return await fetchAllCountries();
    } catch (apiError) {
        console.error("REST Countries API error:", apiError);

        try {
            console.warn("Trying the local country data file...");

            return await fetchLocalCountries();
        } catch (localError) {
            console.error("Local country data error:", localError);

            throw new Error(
                "Unable to load country information. Please check your connection and API key."
            );
        }
    }
}
