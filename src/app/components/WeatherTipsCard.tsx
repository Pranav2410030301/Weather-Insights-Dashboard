import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Lightbulb, CloudRain, Sun, Wind, Snowflake } from 'lucide-react';
import { WeatherData } from '../types/weather';
import { getWeatherTip } from '../utils/weatherHelpers';

interface WeatherTipsCardProps {
  weather: WeatherData;
}

export function WeatherTipsCard({ weather }: WeatherTipsCardProps) {
  const { current, daily } = weather;
  const tip = getWeatherTip(current.condition, current.uvIndex);

  const seasonalTips = [
    {
      icon: CloudRain,
      title: 'Rainy Day Tips',
      content: 'Keep an umbrella handy and avoid low-lying areas prone to flooding.',
      condition: current.condition.includes('Rain'),
    },
    {
      icon: Sun,
      title: 'Sunny Day Tips',
      content: 'Apply SPF 30+ sunscreen every 2 hours and stay hydrated.',
      condition: current.condition === 'Sunny' && current.uvIndex > 5,
    },
    {
      icon: Wind,
      title: 'Windy Conditions',
      content: 'Secure loose items outdoors and be cautious when driving.',
      condition: current.windSpeed > 30,
    },
    {
      icon: Snowflake,
      title: 'Winter Weather',
      content: 'Dress in layers and allow extra time for travel.',
      condition: current.temperature < 5,
    },
  ];

  const activeTips = seasonalTips.filter((tip) => tip.condition);
  const displayTip = activeTips.length > 0 ? activeTips[0] : null;

  return (
    <Card className="col-span-full lg:col-span-1">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="size-5 text-yellow-600" />
          Weather Tips
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Main Tip */}
        <div className="p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
          <div className="flex items-start gap-3">
            <Lightbulb className="size-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-sm mb-1">Today's Tip</div>
              <p className="text-sm text-gray-700 dark:text-gray-300">{tip}</p>
            </div>
          </div>
        </div>

        {/* Seasonal Tip */}
        {displayTip && (
          <div className="p-4 bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-950/30 dark:to-yellow-950/30 rounded-lg">
            <div className="flex items-start gap-3">
              <displayTip.icon className="size-5 text-orange-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-sm mb-1">{displayTip.title}</div>
                <p className="text-sm text-gray-700 dark:text-gray-300">{displayTip.content}</p>
              </div>
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="text-xs text-gray-600 dark:text-gray-400">Best Day</div>
            <div className="font-semibold text-sm mt-1">
              {daily.reduce((best, day) => 
                day.precipitation < best.precipitation ? day : best
              ).condition}
            </div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="text-xs text-gray-600 dark:text-gray-400">Avg Humidity</div>
            <div className="font-semibold text-sm mt-1">
              {Math.round(daily.reduce((sum, day) => sum + day.humidity, 0) / daily.length)}%
            </div>
          </div>
        </div>

        {/* Weekly Outlook */}
        <div className="p-3 border rounded-lg">
          <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">Weekly Outlook</div>
          <p className="text-sm">
            {daily.filter(d => d.precipitation > 50).length > 0
              ? `Expect ${daily.filter(d => d.precipitation > 50).length} rainy days this week.`
              : 'Mostly clear skies expected this week.'}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
