
import React, { useState } from 'react';
import { WeatherData } from '@/types/weather';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { getWeatherIcon } from '@/utils/weatherIcons';

interface WeatherDisplayProps {
  data: WeatherData;
}

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({ data }) => {
  const [isCelsius, setIsCelsius] = useState(true);

  const convertTemp = (temp: number) => {
    return isCelsius ? temp : (temp * 9/5) + 32;
  };

  const formatTemp = (temp: number) => {
    return `${Math.round(convertTemp(temp))}°${isCelsius ? 'C' : 'F'}`;
  };

  const WeatherIcon = getWeatherIcon(data.weather[0].main.toLowerCase());

  return (
    <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white p-6">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold mb-2">
          {data.name}, {data.sys.country}
        </h2>
        <p className="text-white/80 text-lg capitalize">
          {data.weather[0].description}
        </p>
      </div>

      <div className="flex items-center justify-center mb-8">
        <div className="text-center">
          <div className="flex items-center justify-center mb-4">
            <WeatherIcon className="w-16 h-16 text-white/90" />
          </div>
          <div className="text-6xl font-light mb-4">
            {formatTemp(data.main.temp)}
          </div>
          <div className="flex items-center justify-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsCelsius(!isCelsius)}
              className="text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              Switch to °{isCelsius ? 'F' : 'C'}
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white/10 rounded-xl p-4 text-center backdrop-blur-sm">
          <p className="text-white/70 text-sm mb-1">Feels like</p>
          <p className="text-xl font-semibold">{formatTemp(data.main.feels_like)}</p>
        </div>
        
        <div className="bg-white/10 rounded-xl p-4 text-center backdrop-blur-sm">
          <p className="text-white/70 text-sm mb-1">Min / Max</p>
          <p className="text-xl font-semibold">
            {formatTemp(data.main.temp_min)} / {formatTemp(data.main.temp_max)}
          </p>
        </div>
        
        <div className="bg-white/10 rounded-xl p-4 text-center backdrop-blur-sm">
          <p className="text-white/70 text-sm mb-1">Humidity</p>
          <p className="text-xl font-semibold">{data.main.humidity}%</p>
        </div>
        
        <div className="bg-white/10 rounded-xl p-4 text-center backdrop-blur-sm">
          <p className="text-white/70 text-sm mb-1">Wind Speed</p>
          <p className="text-xl font-semibold">{Math.round(data.wind.speed * 3.6)} km/h</p>
        </div>
      </div>

      {data.main.pressure && (
        <div className="mt-4 bg-white/10 rounded-xl p-4 text-center backdrop-blur-sm">
          <p className="text-white/70 text-sm mb-1">Pressure</p>
          <p className="text-xl font-semibold">{data.main.pressure} hPa</p>
        </div>
      )}
    </Card>
  );
};

export default WeatherDisplay;
