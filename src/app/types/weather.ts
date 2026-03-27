export interface WeatherData {
  location: {
    city: string;
    country: string;
    coordinates: { lat: number; lon: number };
  };
  current: {
    temperature: number;
    feelsLike: number;
    condition: string;
    icon: string;
    humidity: number;
    windSpeed: number;
    windDirection: string;
    pressure: number;
    visibility: number;
    uvIndex: number;
    aqi: number;
    sunrise: string;
    sunset: string;
  };
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  alerts: WeatherAlert[];
}

export interface HourlyForecast {
  time: string;
  temperature: number;
  condition: string;
  icon: string;
  precipitation: number;
  windSpeed: number;
}

export interface DailyForecast {
  date: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
  precipitation: number;
  humidity: number;
  uvIndex: number;
}

export interface WeatherAlert {
  id: string;
  type: 'warning' | 'watch' | 'advisory';
  title: string;
  description: string;
  severity: 'extreme' | 'severe' | 'moderate' | 'minor';
  startTime: string;
  endTime: string;
}

export interface UserPreferences {
  temperatureUnit: 'celsius' | 'fahrenheit';
  windSpeedUnit: 'kmh' | 'mph';
  theme: 'light' | 'dark' | 'system';
  favoriteLocations: string[];
  notifications: {
    enabled: boolean;
    temperatureThreshold?: number;
    weatherConditions: string[];
  };
}
