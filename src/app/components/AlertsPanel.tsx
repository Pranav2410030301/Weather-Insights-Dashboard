import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { WeatherAlert } from '../types/weather';
import { AlertTriangle, AlertCircle, Info, Clock } from 'lucide-react';
import { Badge } from './ui/badge';

interface AlertsPanelProps {
  alerts: WeatherAlert[];
}

const severityConfig = {
  extreme: {
    icon: AlertTriangle,
    variant: 'destructive' as const,
    bgColor: 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900',
  },
  severe: {
    icon: AlertCircle,
    variant: 'default' as const,
    bgColor: 'bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-900',
  },
  moderate: {
    icon: AlertCircle,
    variant: 'default' as const,
    bgColor: 'bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-900',
  },
  minor: {
    icon: Info,
    variant: 'default' as const,
    bgColor: 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900',
  },
};

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  const formatTime = (timeString: string) => {
    const date = new Date(timeString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="size-5" />
          Weather Alerts & Notifications
        </CardTitle>
      </CardHeader>
      <CardContent>
        {alerts.length === 0 ? (
          <div className="text-center py-8">
            <Info className="size-12 mx-auto text-gray-400 mb-2" />
            <p className="text-gray-600 dark:text-gray-400">No active weather alerts</p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
              You'll be notified when severe weather is detected
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {alerts.map((alert) => {
              const config = severityConfig[alert.severity];
              const Icon = config.icon;

              return (
                <Alert key={alert.id} className={config.bgColor}>
                  <Icon className="size-4" />
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <AlertTitle className="flex items-center gap-2">
                        {alert.title}
                        <Badge variant={config.variant} className="capitalize">
                          {alert.type}
                        </Badge>
                      </AlertTitle>
                      <AlertDescription className="mt-2">
                        {alert.description}
                      </AlertDescription>
                      <div className="flex items-center gap-4 mt-3 text-xs text-gray-600 dark:text-gray-400">
                        <div className="flex items-center gap-1">
                          <Clock className="size-3" />
                          <span>Start: {formatTime(alert.startTime)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="size-3" />
                          <span>End: {formatTime(alert.endTime)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Alert>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
