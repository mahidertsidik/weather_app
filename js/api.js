const API_MANAGER = {
    async fetchWeather(query, isCoords = false, units = 'metric') {
        const url = isCoords 
            ? `${CONFIG.BASE_URL}/weather?lat=${query.lat}&lon=${query.lon}&appid=${CONFIG.API_KEY}&units=${units}`
            : `${CONFIG.BASE_URL}/weather?q=${query}&appid=${CONFIG.API_KEY}&units=${units}`;
        
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error('City not found');
            return await response.json();
        } catch (error) {
            console.error('Weather Fetch Error:', error);
            throw error;
        }
    },

    async fetchForecast(query, isCoords = false, units = 'metric') {
        const url = isCoords 
            ? `${CONFIG.BASE_URL}/forecast?lat=${query.lat}&lon=${query.lon}&appid=${CONFIG.API_KEY}&units=${units}`
            : `${CONFIG.BASE_URL}/forecast?q=${query}&appid=${CONFIG.API_KEY}&units=${units}`;
        
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error('Forecast not found');
            return await response.json();
        } catch (error) {
            console.error('Forecast Fetch Error:', error);
            throw error;
        }
    },

    async geocode(city) {
        const url = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=${CONFIG.API_KEY}`;
        try {
            const response = await fetch(url);
            return await response.json();
        } catch (error) {
            console.error('Geocoding Error:', error);
            return [];
        }
    },

    async fetchAirPollution(lat, lon) {
        const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${CONFIG.API_KEY}`;
        try {
            const response = await fetch(url);
            return await response.json();
        } catch (error) {
            console.error('AQI Error:', error);
            return null;
        }
    }
};
