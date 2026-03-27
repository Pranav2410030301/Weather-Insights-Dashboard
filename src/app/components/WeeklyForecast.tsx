import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { DailyForecast, UserPreferences } from '../types/weather';
import { celsiusToFahrenheit, formatDate } from '../utils/weatherHelpers';
import { Cloud, CloudRain, CloudDrizzle, Sun, CloudSun, Droplets } from 'lucide-react';

interface WeeklyForecastProps {
  daily: DailyForecast[];
  preferences: UserPreferences;
}

const weatherIcons: Record<string, any> = {
  'sun': Sun,
  'cloud': Cloud,
  'cloud-sun': CloudSun,
  'cloud-rain': CloudRain,
  'cloud-drizzle': CloudDrizzle,
};

export function WeeklyForecast({ daily, preferences }: WeeklyForecastProps) {
  const isCelsius = preferences.temperatureUnit === 'celsius';

  return (
    <Card className="col-span-full lg:col-span-1">
      <CardHeader>
        <CardTitle>7-Day Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {daily.map((day, index) => {
            const WeatherIcon = weatherIcons[day.icon] || Cloud;
            const highTemp = isCelsius ? day.high : celsiusToFahrenheit(day.high);
            const lowTemp = isCelsius ? day.low : celsiusToFahrenheit(day.low);

            return (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors"
              >
                {/* Date */}
                <div className="flex-1">
                  <div className="font-semibold">
                    {index === 0 ? 'Today' : formatDate(day.date).split(',')[0]}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    {formatDate(day.date).split(',')[1]?.trim()}
                  </div>
                </div>

                {/* Weather Icon */}
                <div className="flex-1 flex justify-center">
                  <WeatherIcon className="size-8 text-blue-600" />
                </div>

                {/* Condition */}
                <div className="flex-1 text-center">
                  <div className="text-sm">{day.condition}</div>
                  <div className="flex items-center justify-center gap-1 text-xs text-gray-600 dark:text-gray-400">
                    <Droplets className="size-3" />
                    {day.precipitation}%
                  </div>
                </div>

                {/* Temperature Range */}
                <div className="flex-1 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <span className="font-bold">{highTemp}°</span>
                    <span className="text-gray-500">{lowTemp}°</span>
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    UV: {day.uvIndex}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
