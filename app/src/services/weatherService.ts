const API_KEY = '9433d85635c2079b94af0bfb61366d71'; // Your OpenWeatherMap API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const fetchWeatherByCity = async (city: string) => {
  if (!API_KEY) {
    throw new Error('Please add your OpenWeatherMap API key to src/services/weatherService.ts');
  }

  const response = await fetch(
    `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  );

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('City not found');
    }
    if (response.status === 401) {
      throw new Error('Invalid API key');
    }
    throw new Error('Failed to fetch weather data');
  }

  return response.json();
};

export const fetchWeatherByCoords = async (lat: number, lon: number) => {
  if (!API_KEY) {
    throw new Error('Please add your OpenWeatherMap API key to src/services/weatherService.ts');
  }

  const response = await fetch(
    `${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Invalid API key');
    }
    throw new Error('Failed to fetch weather data');
  }

  return response.json();
};
