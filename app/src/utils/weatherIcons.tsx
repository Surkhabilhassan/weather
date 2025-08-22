
import { 
  Sun, 
  CloudRain, 
  CloudSnow, 
  CloudSun, 
  Cloudy, 
  Wind,
  ThermometerSnowflake,
  ThermometerSun
} from 'lucide-react';

export const getWeatherIcon = (weatherMain: string) => {
  switch (weatherMain) {
    case 'clear':
      return Sun;
    case 'rain':
    case 'drizzle':
      return CloudRain;
    case 'snow':
      return CloudSnow;
    case 'clouds':
      return Cloudy;
    case 'mist':
    case 'fog':
    case 'haze':
      return CloudSun;
    case 'thunderstorm':
      return CloudRain;
    case 'wind':
      return Wind;
    default:
      return CloudSun;
  }
};
