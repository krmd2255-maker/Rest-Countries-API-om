


//Load country information from the local data.json file.

export async function getCountries() {
    try {
        const response = await fetch(
            new URL("../data.json", import.meta.url)
        );

        if (!response.ok) {
            throw new Error(
                `Unable to load country data: ${response.status}`
            );
        }

        const countries = await response.json();

        if (!Array.isArray(countries)) {
            throw new Error("Country data must be an array.");
        }

        return countries;

    } catch (error) {
        console.error("Country data loading error:", error);
        throw error;
    }
}
