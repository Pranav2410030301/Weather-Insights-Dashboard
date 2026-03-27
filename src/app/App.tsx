import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { CurrentWeather } from './components/CurrentWeather';
import { HourlyForecast } from './components/HourlyForecast';
import { WeeklyForecast } from './components/WeeklyForecast';
import { InteractiveMap } from './components/InteractiveMap';
import { AlertsPanel } from './components/AlertsPanel';
import { SettingsDialog } from './components/SettingsDialog';
import { WeatherTipsCard } from './components/WeatherTipsCard';
import { mockWeatherData } from './data/mockWeatherData';
import { UserPreferences } from './types/weather';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';

function App() {
  const [currentLocation, setCurrentLocation] = useState('New York');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    const saved = localStorage.getItem('weatherPreferences');
    return saved
      ? JSON.parse(saved)
      : {
          temperatureUnit: 'celsius',
          windSpeedUnit: 'kmh',
          theme: 'system',
          favoriteLocations: [],
          notifications: {
            enabled: true,
            weatherConditions: ['storm', 'heavy-rain', 'snow'],
          },
        };
  });

  const weather = mockWeatherData[currentLocation];

  useEffect(() => {
    localStorage.setItem('weatherPreferences', JSON.stringify(preferences));
  }, [preferences]);

  useEffect(() => {
    // Apply theme
    const root = document.documentElement;
    if (preferences.theme === 'dark') {
      root.classList.add('dark');
    } else if (preferences.theme === 'light') {
      root.classList.remove('dark');
    } else {
      // System theme
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (isDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [preferences.theme]);

  const handleLocationChange = (location: string) => {
    setCurrentLocation(location);
    toast.success(`Location changed to ${location}`);
  };

  const handleToggleFavorite = (location: string) => {
    setPreferences((prev) => {
      const isFavorite = prev.favoriteLocations.includes(location);
      const newFavorites = isFavorite
        ? prev.favoriteLocations.filter((loc) => loc !== location)
        : [...prev.favoriteLocations, location];

      toast.success(
        isFavorite
          ? `${location} removed from favorites`
          : `${location} added to favorites`
      );

      return {
        ...prev,
        favoriteLocations: newFavorites,
      };
    });
  };

  const handleThemeChange = (theme: 'light' | 'dark' | 'system') => {
    setPreferences((prev) => ({ ...prev, theme }));
  };

  if (!weather) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Location not found</h2>
          <p className="text-gray-600">Please select a valid location</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header
        currentLocation={currentLocation}
        onLocationChange={handleLocationChange}
        onSettingsClick={() => setSettingsOpen(true)}
        favoriteLocations={preferences.favoriteLocations}
        onToggleFavorite={handleToggleFavorite}
      />

      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Current Weather - Takes 2 columns on large screens */}
          <CurrentWeather weather={weather} preferences={preferences} />

          {/* Weekly Forecast - Takes 1 column */}
          <WeeklyForecast daily={weather.daily} preferences={preferences} />

          {/* Hourly Forecast - Full width */}
          <HourlyForecast hourly={weather.hourly} preferences={preferences} />

          {/* Alerts Panel - Full width */}
          <AlertsPanel alerts={weather.alerts} />

          {/* Interactive Map - Takes 2 columns */}
          <InteractiveMap weather={weather} />

          {/* Weather Tips - Takes 1 column */}
          <WeatherTipsCard weather={weather} />
        </div>
      </main>

      <SettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        preferences={preferences}
        onPreferencesChange={setPreferences}
        onThemeChange={handleThemeChange}
      />

      <Toaster />
    </div>
  );
}

export default App;
