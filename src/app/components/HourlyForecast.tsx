import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { HourlyForecast as HourlyForecastType, UserPreferences } from '../types/weather';
import { celsiusToFahrenheit, kmhToMph } from '../utils/weatherHelpers';
import { Cloud, CloudRain, CloudDrizzle, Sun, Moon, CloudSun, CloudMoon, Sunrise, Sunset } from 'lucide-react';

interface HourlyForecastProps {
  hourly: HourlyForecastType[];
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

export function HourlyForecast({ hourly, preferences }: HourlyForecastProps) {
  const isCelsius = preferences.temperatureUnit === 'celsius';
  const isKmh = preferences.windSpeedUnit === 'kmh';

  const temperatureData = hourly.map((h) => ({
    time: h.time.replace(':00', ''),
    temperature: isCelsius ? h.temperature : celsiusToFahrenheit(h.temperature),
  }));

  const precipitationData = hourly.map((h) => ({
    time: h.time.replace(':00', ''),
    precipitation: h.precipitation,
  }));

  const windData = hourly.map((h) => ({
    time: h.time.replace(':00', ''),
    wind: isKmh ? h.windSpeed : kmhToMph(h.windSpeed),
  }));

  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>Hourly Forecast (Next 24 Hours)</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="temperature" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="temperature">Temperature</TabsTrigger>
            <TabsTrigger value="precipitation">Precipitation</TabsTrigger>
            <TabsTrigger value="wind">Wind</TabsTrigger>
          </TabsList>

          <TabsContent value="temperature" className="space-y-4">
            {/* Temperature Chart */}
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={temperatureData}>
                  <defs>
                    <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-700" />
                  <XAxis 
                    dataKey="time" 
                    interval={2}
                    className="text-xs"
                  />
                  <YAxis 
                    unit={`°${isCelsius ? 'C' : 'F'}`}
                    className="text-xs"
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--popover)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px'
                    }}
                    formatter={(value: number) => [`${value}°${isCelsius ? 'C' : 'F'}`, 'Temperature']}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="temperature" 
                    stroke="#3b82f6" 
                    fillOpacity={1} 
                    fill="url(#colorTemp)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Hourly Icons Strip */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {hourly.map((h, index) => {
                const WeatherIcon = weatherIcons[h.icon] || Cloud;
                return (
                  <div key={index} className="flex flex-col items-center min-w-[60px] p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="text-xs text-gray-600 dark:text-gray-400">{h.time.replace(':00', '')}</div>
                    <WeatherIcon className="size-6 text-blue-600 my-1" />
                    <div className="text-sm font-semibold">
                      {isCelsius ? h.temperature : celsiusToFahrenheit(h.temperature)}°
                    </div>
                  </div>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="precipitation" className="space-y-4">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={precipitationData}>
                  <defs>
                    <linearGradient id="colorPrecip" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-700" />
                  <XAxis 
                    dataKey="time" 
                    interval={2}
                    className="text-xs"
                  />
                  <YAxis 
                    unit="%"
                    className="text-xs"
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--popover)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px'
                    }}
                    formatter={(value: number) => [`${value}%`, 'Precipitation']}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="precipitation" 
                    stroke="#06b6d4" 
                    fillOpacity={1} 
                    fill="url(#colorPrecip)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          <TabsContent value="wind" className="space-y-4">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={windData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-700" />
                  <XAxis 
                    dataKey="time" 
                    interval={2}
                    className="text-xs"
                  />
                  <YAxis 
                    unit={isKmh ? ' km/h' : ' mph'}
                    className="text-xs"
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--popover)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px'
                    }}
                    formatter={(value: number) => [`${value} ${isKmh ? 'km/h' : 'mph'}`, 'Wind Speed']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="wind" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
