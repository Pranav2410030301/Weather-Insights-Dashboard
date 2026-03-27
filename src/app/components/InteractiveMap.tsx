import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { WeatherData } from '../types/weather';

interface InteractiveMapProps {
  weather: WeatherData;
}

export function InteractiveMap({ weather }: InteractiveMapProps) {
  const [zoom, setZoom] = useState(10);
  const [activeLayer, setActiveLayer] = useState<'radar' | 'satellite' | 'temperature'>('radar');

  const handleZoomIn = () => setZoom(Math.min(zoom + 2, 18));
  const handleZoomOut = () => setZoom(Math.max(zoom - 2, 4));

  // Mock map visualization - in a real app, this would integrate with a mapping service
  return (
    <Card className="col-span-full lg:col-span-1">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Live Weather Map</span>
          <Button variant="ghost" size="icon">
            <Maximize2 className="size-4" />
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="radar" onValueChange={(v) => setActiveLayer(v as any)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="radar">Radar</TabsTrigger>
            <TabsTrigger value="satellite">Satellite</TabsTrigger>
            <TabsTrigger value="temperature">Temperature</TabsTrigger>
          </TabsList>

          <TabsContent value="radar" className="space-y-4">
            <div className="relative h-64 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-950 dark:to-blue-900 rounded-lg overflow-hidden">
              {/* Mock radar visualization */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="size-32 mx-auto mb-4 rounded-full border-4 border-blue-500 border-dashed animate-spin" style={{ animationDuration: '3s' }} />
                  <div className="text-sm text-gray-700 dark:text-gray-300">
                    Scanning for precipitation...
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                    {weather.location.city}, {weather.location.country}
                  </div>
                </div>
              </div>
              
              {/* Map controls */}
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <Button variant="secondary" size="icon" onClick={handleZoomIn}>
                  <ZoomIn className="size-4" />
                </Button>
                <Button variant="secondary" size="icon" onClick={handleZoomOut}>
                  <ZoomOut className="size-4" />
                </Button>
              </div>

              {/* Location marker */}
              <div className="absolute bottom-4 left-4 bg-white dark:bg-gray-800 px-3 py-2 rounded-lg shadow-lg text-xs">
                Zoom: {zoom}x
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="size-3 bg-green-500 rounded" />
                <span>No Rain</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 bg-yellow-500 rounded" />
                <span>Light</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 bg-orange-500 rounded" />
                <span>Moderate</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 bg-red-500 rounded" />
                <span>Heavy</span>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="satellite" className="space-y-4">
            <div className="relative h-64 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-800 dark:to-gray-900 rounded-lg overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                    Satellite View
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    Cloud coverage: {weather.current.humidity}%
                  </div>
                </div>
              </div>
              
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <Button variant="secondary" size="icon" onClick={handleZoomIn}>
                  <ZoomIn className="size-4" />
                </Button>
                <Button variant="secondary" size="icon" onClick={handleZoomOut}>
                  <ZoomOut className="size-4" />
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="temperature" className="space-y-4">
            <div className="relative h-64 bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-950 dark:to-red-950 rounded-lg overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-6">
                  <div className="text-4xl font-bold text-orange-600 mb-2">
                    {weather.current.temperature}°C
                  </div>
                  <div className="text-sm text-gray-700 dark:text-gray-300">
                    Current Temperature
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                    {weather.location.city}
                  </div>
                </div>
              </div>
              
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <Button variant="secondary" size="icon" onClick={handleZoomIn}>
                  <ZoomIn className="size-4" />
                </Button>
                <Button variant="secondary" size="icon" onClick={handleZoomOut}>
                  <ZoomOut className="size-4" />
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="size-3 bg-blue-500 rounded" />
                <span>Cold</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 bg-green-500 rounded" />
                <span>Mild</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 bg-yellow-500 rounded" />
                <span>Warm</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 bg-red-500 rounded" />
                <span>Hot</span>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
