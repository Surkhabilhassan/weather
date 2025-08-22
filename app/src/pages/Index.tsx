
import React, { useState, useEffect } from 'react';
import WeatherSearch from '@/components/WeatherSearch';
import WeatherDisplay from '@/components/WeatherDisplay';
import { WeatherData } from '@/types/weather';
import { fetchWeatherByCity, fetchWeatherByCoords } from '@/services/weatherService';
import { toast } from '@/hooks/use-toast';
import { MapPin, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Index = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (city: string) => {
    if (!city.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchWeatherByCity(city);
      setWeatherData(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch weather data';
      setError(errorMessage);
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLocationClick = () => {
    if (!navigator.geolocation) {
      toast({
        title: "Error",
        description: "Geolocation is not supported by this browser",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const data = await fetchWeatherByCoords(latitude, longitude);
          setWeatherData(data);
        } catch (err) {
          const errorMessage = err instanceof Error ? err.message : 'Failed to fetch weather data';
          setError(errorMessage);
          toast({
            title: "Error",
            description: errorMessage,
            variant: "destructive",
          });
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        setLoading(false);
        let errorMessage = 'Failed to get your location';
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied by user';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information is unavailable';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out';
            break;
        }
        
        setError(errorMessage);
        toast({
          title: "Location Error",
          description: errorMessage,
          variant: "destructive",
        });
      }
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent"></div>
      <div className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold text-white mb-4 tracking-tight">
              Weather App
            </h1>
            <p className="text-blue-100 text-lg">
              Get instant weather updates for any location
            </p>
          </div>

          {/* Search Section */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-8 border border-white/20">
            <WeatherSearch onSearch={handleSearch} loading={loading} />
            
            <div className="flex items-center justify-center mt-4">
              <div className="flex items-center text-white/70 text-sm">
                <span className="mr-2">or</span>
              </div>
            </div>
            
            <div className="flex justify-center mt-4">
              <Button
                onClick={handleLocationClick}
                disabled={loading}
                variant="secondary"
                className="bg-white/20 border-white/30 text-white hover:bg-white/30 transition-all duration-200"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <MapPin className="w-4 h-4 mr-2" />
                )}
                Use Current Location
              </Button>
            </div>
          </div>

          {/* Weather Display */}
          {weatherData && (
            <div className="animate-fade-in">
              <WeatherDisplay data={weatherData} />
            </div>
          )}

          {/* Error State */}
          {error && !loading && !weatherData && (
            <div className="bg-red-500/10 backdrop-blur-md rounded-2xl p-6 border border-red-500/20 text-center">
              <p className="text-red-100 text-lg">{error}</p>
              <p className="text-red-200/70 text-sm mt-2">
                Please try searching for a different city or check your connection
              </p>
            </div>
          )}

          {/* Welcome State */}
          {!weatherData && !loading && !error && (
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 text-center border border-white/10">
              <div className="text-6xl mb-4">🌤️</div>
              <h2 className="text-2xl font-semibold text-white mb-2">
                Welcome to Weather App
              </h2>
              <p className="text-blue-100">
                Search for a city or use your current location to get started
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;
