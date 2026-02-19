import { WEATHER_API_URL, WEATHER_API_KEY } from './constants';

export function fetchFiveDayForecast(cityName) {
  return fetch(
    `${WEATHER_API_URL}?q=${cityName}&appid=${WEATHER_API_KEY}&units=imperial`
  )
    .then((response) => {
      if (!response.ok) {
        return Promise.reject('City not found');
      }
      return response.json();
    })
    .then((data) => {
      return data;
    })
    .catch((error) => {
      return Promise.reject(error);
    });
}
