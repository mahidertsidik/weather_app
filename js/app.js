document.addEventListener('DOMContentLoaded', () => {
    const cityInput = document.getElementById('cityInput');
    const searchBtn = document.getElementById('searchBtn');
    const locationBtn = document.getElementById('locationBtn');
    const unitToggle = document.getElementById('unitToggle');
    const themeBtn = document.getElementById('themeBtn');
    let debounceTimer;

    // Initialize App
    const init = async () => {
        UI_MANAGER.init();
        const lastCity = getCity() || 'London';
        await loadWeatherData(lastCity);
    };

    const loadWeatherData = async (city) => {
        try {
            const units = UI_MANAGER.currentUnit;
            const weather = await API_MANAGER.fetchWeather(city, false, units);
            const forecast = await API_MANAGER.fetchForecast(city, false, units);
            const aqi = await API_MANAGER.fetchAirPollution(weather.coord.lat, weather.coord.lon);
            
            UI_MANAGER.updateWeather(weather, aqi);
            UI_MANAGER.updateForecast(forecast);
            
            saveCity(weather.name);
        } catch (error) {
            UI_MANAGER.showToast('City not found. Please try again.', true);
        }
    };

    const loadLocationData = async (lat, lon) => {
        try {
            const units = UI_MANAGER.currentUnit;
            const weather = await API_MANAGER.fetchWeather({ lat, lon }, true, units);
            const forecast = await API_MANAGER.fetchForecast({ lat, lon }, true, units);
            const aqi = await API_MANAGER.fetchAirPollution(lat, lon);
            
            UI_MANAGER.updateWeather(weather, aqi);
            UI_MANAGER.updateForecast(forecast);
            
            saveCity(weather.name);
        } catch (error) {
            UI_MANAGER.showToast('Location error. Please try again.', true);
        }
    };

    // Events
    searchBtn.addEventListener('click', () => {
        const city = cityInput.value.trim();
        if (city) {
            loadWeatherData(city);
            UI_MANAGER.setSearching(false);
        }
    });

    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const city = cityInput.value.trim();
            if (city) {
                loadWeatherData(city);
                UI_MANAGER.hideSuggestions();
            }
        }
    });

    cityInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        const query = e.target.value.trim();
        
        if (query.length < 3) {
            UI_MANAGER.hideSuggestions();
            return;
        }

        debounceTimer = setTimeout(async () => {
            const suggestions = await API_MANAGER.geocode(query);
            UI_MANAGER.showSuggestions(suggestions, (selected) => {
                cityInput.value = selected.name;
                loadWeatherData(selected.name);
                UI_MANAGER.setSearching(false);
            });
        }, 500);
    });

    cityInput.addEventListener('focus', () => {
        UI_MANAGER.setSearching(true);
    });

    cityInput.addEventListener('blur', (e) => {
        // Only exit searching state if click is definitely outside search-wrapper
        setTimeout(() => {
            const activeElement = document.activeElement;
            const searchWrapper = document.querySelector('.search-wrapper');
            
            // Critical: If the user is clicking on search suggestions or the search button, don't exit
            if (!searchWrapper.contains(activeElement)) {
                UI_MANAGER.setSearching(false);
                UI_MANAGER.hideSuggestions();
            }
        }, 300);
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            UI_MANAGER.setSearching(false);
            UI_MANAGER.hideSuggestions();
            cityInput.blur();
        }
    });

    // Close suggestions and spotlight mode when clicking the background overlay
    document.addEventListener('click', (e) => {
        const isOverlay = e.target.classList.contains('background-overlay');
        const isOutside = !e.target.closest('.search-wrapper');
        
        if (isOverlay || isOutside) {
            UI_MANAGER.setSearching(false);
            UI_MANAGER.hideSuggestions();
        }
    });

    locationBtn.addEventListener('click', () => {
        if (navigator.geolocation) {
            UI_MANAGER.showToast('Fetching location...');
            navigator.geolocation.getCurrentPosition(
                (pos) => loadLocationData(pos.coords.latitude, pos.coords.longitude),
                () => UI_MANAGER.showToast('Location access denied.', true)
            );
        } else {
            UI_MANAGER.showToast('Geolocation not supported.', true);
        }
    });

    unitToggle.addEventListener('click', () => {
        UI_MANAGER.currentUnit = UI_MANAGER.currentUnit === 'metric' ? 'imperial' : 'metric';
        unitToggle.innerText = UI_MANAGER.currentUnit === 'metric' ? '°C' : '°F';
        
        const currentCity = getCity();
        if (currentCity) loadWeatherData(currentCity);
    });

    themeBtn.addEventListener('click', () => {
        UI_MANAGER.toggleTheme();
    });

    init();
});
