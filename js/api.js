


// ------ REST Countries API ------

// -------Retrieves all countries  from the API ------

// 1 - API Configuration

const API_URL = "https://api.restcountries.com/countries/v5";

// Enter API key here

const API_KEY = "rc_live_ebf01470965846429cd12d5cc5228fe1";

const LIMIT = 100; // Number of countries to retrieve per request


// 2. Retrieve all countries

export async function getCountries() {

    const allCountries = [];

    let offset = 0;

    let hasMore = true;

    while (hasMore) {

        // Build the API request URL.
        const url = `${API_URL}?limit=${LIMIT}&offset=${offset}`;

        // Send the request.
        const response = await fetch(url, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${API_KEY}`
            }
        });

        // Check for HTTP errors.
        if (!response.ok) {
            throw new Error(
                `API request failed: ${response.status}`
            );
        }


    // Convert the response to JSON.

        const result = await response.json();

        // Check for API errors.
        if (result.errors && result.errors.length > 0) {
            throw new Error(
                result.errors.map(error => error.message).join("; ")
            );
        }


        // Extract country records and pagination information.
        const countries = result.data?.objects;
        const metadata = result.data?.meta;

        if (!Array.isArray(countries) || !metadata) {
            throw new Error("Invalid API response.");
        }

        // Add the current batch to our collection.
        allCountries.push(...countries);

        console.log(
            `Retrieved ${allCountries.length} of ${metadata.total} countries.`
        );

        // Check whether additional records exist.
        hasMore = metadata.more;

        // Prepare the next request.
        offset += countries.length;

        // Prevent an endless loop.
        if (hasMore && countries.length === 0) {
            throw new Error("API returned an empty page.");
        }
    }

        console.log( 
        `Successfully retrieved ${allCountries.length} countries.`
    );

    return allCountries;
}