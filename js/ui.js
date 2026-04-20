const UI_MANAGER = {
    elements: {},

    currentUnit: 'metric',
    currentTheme: 'light',
    map: null,
    mapMarker: null,

    init() {
        // Safe element selection
        this.elements = {
            cityName: document.getElementById('cityName'),
            currentDate: document.getElementById('currentDate'),
            temp: document.getElementById('temp'),
            desc: document.getElementById('desc'),
            tempRange: document.getElementById('tempRange'),
            icon: document.getElementById('weatherIcon'),
            feelsLike: document.getElementById('feelsLike'),
            humidity: document.getElementById('humidity'),
            windSpeed: document.getElementById('windSpeed'),
            sunrise: document.getElementById('sunrise'),
            sunset: document.getElementById('sunset'),
            aqiValue: document.getElementById('aqiValue'),
            aqiDesc: document.getElementById('aqiDesc'),
            hourlyContainer: document.getElementById('hourlyContainer'),
            forecastContainer: document.getElementById('forecastContainer'),
            suggestionsContainer: document.getElementById('searchSuggestions'),
            body: document.body,
            toast: document.getElementById('toast'),
            canvas: document.getElementById('canvas3d')
        };
        
        this.initTheme();
        this.initMap();
    },

    initTheme() {
        this.currentTheme = getTheme();
        if (this.currentTheme === 'dark') {
            this.elements.body.classList.add('mood-night');
            if (this.elements.canvas) this.elements.canvas.classList.add('mood-night');
            this.updateThemeIcon(true);
        }
    },

    initMap() {
        const mapEl = document.getElementById('weatherMap');
        if (!mapEl) return;
        
        if (!this.map) {
            this.map = L.map('weatherMap', {
                zoomControl: false,
                attributionControl: false
            }).setView([51.505, -0.09], 10);
            
            this.updateMapLayer();
        }
    },

    updateMapLayer() {
        if (!this.map) return;
        // Keep map vibrant and colorful even in Dark Mode
        const layerUrl = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
            
        if (this.mapLayer) this.map.removeLayer(this.mapLayer);
        this.mapLayer = L.tileLayer(layerUrl).addTo(this.map);
    },

    updateMap(lat, lon) {
        if (!this.map) this.initMap();
        if (!this.map) return;
        
        const pos = [lat, lon];
        this.map.flyTo(pos, 10, { duration: 2 });
        
        if (this.mapMarker) this.map.removeLayer(this.mapMarker);
        
        const circleIcon = L.divIcon({
            className: 'custom-map-marker',
            html: `<div style="width: 20px; height: 20px; background: var(--accent); border: 4px solid white; border-radius: 50%; box-shadow: 0 0 20px var(--accent-glow);"></div>`,
            iconSize: [20, 20],
            iconAnchor: [10, 10]
        });
        
        this.mapMarker = L.marker(pos, { icon: circleIcon }).addTo(this.map);
    },

    toggleTheme() {
        const isDark = this.elements.body.classList.toggle('mood-night');
        if (this.elements.canvas) this.elements.canvas.classList.toggle('mood-night');
        
        this.currentTheme = isDark ? 'dark' : 'light';
        saveTheme(this.currentTheme);
        this.updateThemeIcon(isDark);
        this.updateMapLayer();
        
        this.showToast(`${this.currentTheme.charAt(0).toUpperCase() + this.currentTheme.slice(1)} Mode Activated`);
    },

    updateThemeIcon(isDark) {
        const themeIcon = document.getElementById('themeIcon');
        if (!themeIcon) return;
        if (isDark) {
            themeIcon.innerHTML = `<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>`;
        } else {
            themeIcon.innerHTML = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`;
        }
    },

    setSearching(isSearching) {
        if (!this.elements.body) return;
        if (isSearching) {
            this.elements.body.classList.add('searching-state');
        } else {
            this.elements.body.classList.remove('searching-state');
        }
    },

    updateWeather(data, aqiData = null) {
        if (!this.elements.cityName) return;
        const { name, main, weather, wind, sys, dt, coord } = data;
        const condition = weather[0].main.toLowerCase();
        const iconCode = weather[0].icon;
        
        this.elements.cityName.innerText = name;
        this.elements.currentDate.innerText = this.formatDate(dt);
        this.elements.temp.innerText = `${Math.round(main.temp)}°`;
        this.elements.desc.innerText = weather[0].description;
        this.elements.tempRange.innerText = `H: ${Math.round(main.temp_max)}° L: ${Math.round(main.temp_min)}°`;
        
        this.elements.icon.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
        this.elements.icon.style.filter = 'drop-shadow(0 0 32px rgba(255,255,255,0.4))';

        this.elements.feelsLike.innerText = `${Math.round(main.feels_like)}°`;
        this.elements.humidity.innerText = `${main.humidity}%`;
        this.elements.windSpeed.innerText = `${Math.round(wind.speed)} ${this.currentUnit === 'metric' ? 'km/h' : 'mph'}`;
        this.elements.sunrise.innerText = this.formatTime(sys.sunrise);
        this.elements.sunset.innerText = `Sunset: ${this.formatTime(sys.sunset)}`;

        if (aqiData) {
            const aqiValue = aqiData.list[0].main.aqi;
            const aqiLevels = ['Good', 'Fair', 'Moderate', 'Poor', 'Very Poor'];
            if (this.elements.aqiValue) this.elements.aqiValue.innerText = aqiLevels[aqiValue - 1];
        }

        this.applyMood(condition, sys, dt);
        this.updateMap(coord.lat, coord.lon);
    },

    applyMood(condition, sys, dt) {
        const canvas = this.elements.canvas;
        if (!canvas) return;
        const classes = ['mood-clear', 'mood-clouds', 'mood-rain', 'mood-night'];
        classes.forEach(c => canvas.classList.remove(c));

        const isNight = dt > sys.sunset || dt < sys.sunrise;

        if (isNight && this.currentTheme !== 'light') {
            canvas.classList.add('mood-night');
        } else if (condition.includes('clear')) {
            canvas.classList.add('mood-clear');
        } else if (condition.includes('rain') || condition.includes('drizzle') || condition.includes('thunderstorm')) {
            canvas.classList.add('mood-rain');
        } else {
            canvas.classList.add('mood-clouds');
        }
    },

    updateForecast(data) {
        this.renderHourly(data.list.slice(0, 12)); 
        this.renderDaily(data.list);
    },

    renderHourly(hourlyData) {
        if (!this.elements.hourlyContainer) return;
        this.elements.hourlyContainer.innerHTML = '';
        hourlyData.forEach(item => {
            const div = document.createElement('div');
            div.className = 'hourly-item';
            div.innerHTML = `
                <span class="time">${this.formatTime(item.dt, true)}</span>
                <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png" alt="weather">
                <span class="temp">${Math.round(item.main.temp)}°</span>
            `;
            this.elements.hourlyContainer.appendChild(div);
        });
    },

    renderDaily(list) {
        if (!this.elements.forecastContainer) return;
        this.elements.forecastContainer.innerHTML = '';
        const daily = {};
        list.forEach(item => {
            const date = new Date(item.dt * 1000).toLocaleDateString();
            if (!daily[date]) daily[date] = item;
        });

        Object.values(daily).slice(1, 6).forEach(day => {
            const date = new Date(day.dt * 1000);
            const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
            
            const div = document.createElement('div');
            div.className = 'forecast-item';
            div.innerHTML = `
                <span class="day-name">${dayName}</span>
                <div class="day-weather">
                    <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png" alt="weather">
                    <span>${day.weather[0].main}</span>
                </div>
                <span class="day-temp">${Math.round(day.main.temp_max)}°</span>
            `;
            this.elements.forecastContainer.appendChild(div);
        });
    },

    formatDate(timestamp) {
        return new Date(timestamp * 1000).toLocaleDateString('en-US', {
            weekday: 'long', day: 'numeric', month: 'long'
        });
    },

    formatTime(timestamp, short = false) {
        return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
            hour: 'numeric', minute: short ? undefined : '2-digit', hour12: true
        });
    },

    showSuggestions(results, onSelect) {
        if (!this.elements.suggestionsContainer) return;
        this.elements.suggestionsContainer.innerHTML = '';
        if (results.length === 0) {
            this.hideSuggestions();
            return;
        }

        results.forEach(city => {
            const div = document.createElement('div');
            div.className = 'suggestion-item';
            div.innerHTML = `
                <span class="city-name">${city.name}${city.state ? `, ${city.state}` : ''}</span>
                <span class="country-name">${city.country}</span>
            `;
            div.addEventListener('click', () => {
                onSelect(city);
                this.hideSuggestions();
            });
            this.elements.suggestionsContainer.appendChild(div);
        });

        this.elements.suggestionsContainer.classList.remove('hidden');
    },

    hideSuggestions() {
        if (this.elements.suggestionsContainer) this.elements.suggestionsContainer.classList.add('hidden');
    },

    showToast(message) {
        if (!this.elements.toast) return;
        this.elements.toast.innerText = message;
        this.elements.toast.classList.add('visible');
        setTimeout(() => this.elements.toast.classList.remove('visible'), 3000);
    }
};
