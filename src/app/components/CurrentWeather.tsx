import {
  Cloud,
  Droplets,
  Wind,
  Gauge,
  Eye,
  Sunrise,
  Sunset,
  CloudRain,
  CloudDrizzle,
  Sun,
  Moon,
  CloudSun,
  CloudMoon,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { WeatherData, UserPreferences } from '../types/weather';
import { celsiusToFahrenheit, kmhToMph, getAQILevel, getUVIndexLevel } from '../utils/weatherHelpers';

interface CurrentWeatherProps {
  weather: WeatherData;
  preferences: UserPreferences;
}

const weatherIcons: Record<string, any> = {
  'sun': Sun,
  'moon': Moon,
  'cloud': Cloud,
  'cloud-sun': CloudSun,
  'cloud-moon': CloudMoon,
  'cloud-rain': CloudRain,
  'cloud-drizzle': CloudDrizzle,
  'sunrise': Sunrise,
  'sunset': Sunset,
};

export function CurrentWeather({ weather, preferences }: CurrentWeatherProps) {
  const { current, location } = weather;
  const isCelsius = preferences.temperatureUnit === 'celsius';
  const isKmh = preferences.windSpeedUnit === 'kmh';

  const displayTemp = isCelsius ? current.temperature : celsiusToFahrenheit(current.temperature);
  const displayFeelsLike = isCelsius ? current.feelsLike : celsiusToFahrenheit(current.feelsLike);
  const displayWindSpeed = isKmh ? current.windSpeed : kmhToMph(current.windSpeed);

  const WeatherIcon = weatherIcons[current.icon] || Cloud;
  const aqiLevel = getAQILevel(current.aqi);
  const uvLevel = getUVIndexLevel(current.uvIndex);

  return (
    <Card className="col-span-full lg:col-span-2">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div>
            <div className="text-2xl">{location.city}</div>
            <div className="text-sm font-normal text-gray-600 dark:text-gray-400">
              {location.country}
            </div>
          </div>
          <WeatherIcon className="size-12 text-blue-600" />
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Main Temperature */}
          <div className="text-center">
            <div className="text-6xl font-bold">
              {displayTemp}°{isCelsius ? 'C' : 'F'}
            </div>
            <div className="text-xl text-gray-600 dark:text-gray-400 mt-2">
              {current.condition}
            </div>
            <div className="text-sm text-gray-500 mt-1">
              Feels like {displayFeelsLike}°{isCelsius ? 'C' : 'F'}
            </div>
          </div>

          {/* Weather Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
              <Droplets className="size-5 text-blue-600" />
              <div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Humidity</div>
                <div className="font-semibold">{current.humidity}%</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
              <Wind className="size-5 text-blue-600" />
              <div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Wind</div>
                <div className="font-semibold">
                  {displayWindSpeed} {isKmh ? 'km/h' : 'mph'} {current.windDirection}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
              <Gauge className="size-5 text-blue-600" />
              <div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Pressure</div>
                <div className="font-semibold">{current.pressure} hPa</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
              <Eye className="size-5 text-blue-600" />
              <div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Visibility</div>
                <div className="font-semibold">{current.visibility} km</div>
              </div>
            </div>
          </div>

          {/* Sun Times */}
          <div className="flex items-center justify-around p-4 bg-gradient-to-r from-orange-50 to-blue-50 dark:from-orange-950/30 dark:to-blue-950/30 rounded-lg">
            <div className="flex items-center gap-2">
              <Sunrise className="size-5 text-orange-600" />
              <div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Sunrise</div>
                <div className="font-semibold">{current.sunrise}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Sunset className="size-5 text-orange-600" />
              <div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Sunset</div>
                <div className="font-semibold">{current.sunset}</div>
              </div>
            </div>
          </div>

          {/* Air Quality & UV Index */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 border rounded-lg">
              <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">Air Quality</div>
              <div className="text-2xl font-bold">{current.aqi}</div>
              <div className={`text-sm ${aqiLevel.color}`}>{aqiLevel.label}</div>
            </div>
            <div className="p-3 border rounded-lg">
              <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">UV Index</div>
              <div className="text-2xl font-bold">{current.uvIndex}</div>
              <div className={`text-sm ${uvLevel.color}`}>{uvLevel.label}</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
