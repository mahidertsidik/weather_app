function saveCity(city) {
    localStorage.setItem("lastCity", city);
}

function getCity() {
    return localStorage.getItem("lastCity");
}

function saveTheme(theme) {
    localStorage.setItem("weatherTheme", theme);
}

function getTheme() {
    return localStorage.getItem("weatherTheme") || 'light';
}
