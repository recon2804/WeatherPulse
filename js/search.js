const searchInput = document.getElementById("search-engine");
const suggestionsList = document.getElementById("city-suggesttions");

const selectedCity = document.getElementById("selected-city")
let debounceTimer;

searchInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  const searchedResult = searchInput.value.trim();

  if (searchedResult.length < 2) {
    suggestionsList.innerHTML = "";
    return;
  }

  debounceTimer = setTimeout(() => {
    loadCity(searchedResult);
  }, 400);
});

async function loadCity(cityName) {
  const baseUrl = "https://geocoding-api.open-meteo.com/v1/search";
  const params = new URLSearchParams({
    name: cityName,
    count: 10,
    language: "cs",
    format: "json"
  });

  try {
    const response = await fetch(`${baseUrl}?${params.toString()}`);
    const data = await response.json();

    renderSuggestions(data.results || []);
  } catch (error) {
    console.error("Chyba při načítání dat:", error);
  }
}

function renderSuggestions(cities) {
  suggestionsList.innerHTML = ""; 

  cities.forEach((city) => {
    const li = document.createElement("li");

    li.textContent = `${city.name} ${city.country}`;

    li.addEventListener("click", () => {
      searchInput.value = city.name;
      suggestionsList.innerHTML = "";
      onCitySelected(city);
    });

    suggestionsList.appendChild(li);
  });
}

function onCitySelected(city) {
    selectedCity.textContent = `${city.name}, ${city.country}`
  console.log("Vybrané město:", city.name);
  console.log("Souřadnice pro počasí:", city.latitude, city.longitude);
}

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-wrapper")) {
    suggestionsList.innerHTML = "";
  }
});
