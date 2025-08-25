"use strict";
import updateWeather from "./weather.js";
import './style.scss'

// ============================================================================================================
const citiesList = document.getElementById('cities-list');
const weatherBtn = document.querySelector('.weather-refresh-btn');

citiesList.addEventListener('change', () => {
    const selectedCity = citiesList.value;
    updateWeather(selectedCity);
});

weatherBtn.addEventListener('click', () => {
    const selectedCity = citiesList.value;
    updateWeather(selectedCity);
});

updateWeather(citiesList.value);