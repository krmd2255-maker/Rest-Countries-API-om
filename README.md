# Frontend Mentor - REST Countries API with color theme switcher

![Design preview for the REST Countries API with color theme switcher coding challenge](./design/desktop-preview.jpg)

## Welcome! 👋


# Rest Countries API
A responsive web application that retrieves country information from the REST Countries API and displays it dynamically. Users can search for countries, filter by region, view detailed country information, and navigate between neighboring countries.

## Project Overview
The Rest Countries API application provides an interactive way to explore information about countries around the world. The application uses HTML, CSS, and vanilla JavaScript. Country information is retrieved from an external API and displayed dynamically in the browser.

### Features
Country Listing: Display countries with their flags, names, populations, regions, and capitals.

Country Search: Search for countries by name.

Region Filtering: Filter countries by geographical region.

Country Details: View detailed information about an individual country.

Border Navigation: Navigate to neighboring countries from the country details page.

Light and Dark Themes: Switch between light and dark display modes.

Theme Persistence: Remember the selected theme using browser local storage.

Responsive Design: Adapt the interface to desktop, tablet, and mobile screens.

Error Handling: Display messages when country information cannot be retrieved or a country cannot be found.

### Technologies Used
HTML5
CSS3
JavaScript (ES Modules)
REST Countries API
Fetch API
Browser DOM API
Local Storage
Visual Studio Code
Git and GitHub


### File Descriptions

index.html  Main application page containing the search, region filter, and country listing.

country.html	Displays detailed information about a selected country.

css/styles.css	Provides the application styling and responsive layouts.

js/api.js	Handles API requests and country data retrieval.

js/app.js	Displays country cards and implements search and region filtering.

js/country.js	Displays country details and handles neighboring-country navigation.

js/theme.js	Controls the light and dark themes and saves the selected preference.