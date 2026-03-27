import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { UserPreferences } from '../types/weather';
import { Sun, Moon, Monitor } from 'lucide-react';

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preferences: UserPreferences;
  onPreferencesChange: (preferences: UserPreferences) => void;
  onThemeChange: (theme: 'light' | 'dark' | 'system') => void;
}

export function SettingsDialog({
  open,
  onOpenChange,
  preferences,
  onPreferencesChange,
  onThemeChange,
}: SettingsDialogProps) {
  const [localPrefs, setLocalPrefs] = useState(preferences);

  const handleSave = () => {
    onPreferencesChange(localPrefs);
    onOpenChange(false);
  };

  const updatePreference = <K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K]
  ) => {
    setLocalPrefs((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>
            Customize your weather dashboard preferences
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Theme Selection */}
          <div className="space-y-3">
            <Label>Theme</Label>
            <div className="grid grid-cols-3 gap-2">
              <Button
                variant={localPrefs.theme === 'light' ? 'default' : 'outline'}
                className="flex flex-col gap-2 h-auto py-3"
                onClick={() => {
                  updatePreference('theme', 'light');
                  onThemeChange('light');
                }}
              >
                <Sun className="size-5" />
                <span className="text-xs">Light</span>
              </Button>
              <Button
                variant={localPrefs.theme === 'dark' ? 'default' : 'outline'}
                className="flex flex-col gap-2 h-auto py-3"
                onClick={() => {
                  updatePreference('theme', 'dark');
                  onThemeChange('dark');
                }}
              >
                <Moon className="size-5" />
                <span className="text-xs">Dark</span>
              </Button>
              <Button
                variant={localPrefs.theme === 'system' ? 'default' : 'outline'}
                className="flex flex-col gap-2 h-auto py-3"
                onClick={() => {
                  updatePreference('theme', 'system');
                  onThemeChange('system');
                }}
              >
                <Monitor className="size-5" />
                <span className="text-xs">System</span>
              </Button>
            </div>
          </div>

          <Separator />

          {/* Units */}
          <div className="space-y-4">
            <Label>Units</Label>
            
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-sm">Temperature</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  {localPrefs.temperatureUnit === 'celsius' ? 'Celsius (°C)' : 'Fahrenheit (°F)'}
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant={localPrefs.temperatureUnit === 'celsius' ? 'default' : 'outline'}
                  onClick={() => updatePreference('temperatureUnit', 'celsius')}
                >
                  °C
                </Button>
                <Button
                  size="sm"
                  variant={localPrefs.temperatureUnit === 'fahrenheit' ? 'default' : 'outline'}
                  onClick={() => updatePreference('temperatureUnit', 'fahrenheit')}
                >
                  °F
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-sm">Wind Speed</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  {localPrefs.windSpeedUnit === 'kmh' ? 'Kilometers per hour' : 'Miles per hour'}
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant={localPrefs.windSpeedUnit === 'kmh' ? 'default' : 'outline'}
                  onClick={() => updatePreference('windSpeedUnit', 'kmh')}
                >
                  km/h
                </Button>
                <Button
                  size="sm"
                  variant={localPrefs.windSpeedUnit === 'mph' ? 'default' : 'outline'}
                  onClick={() => updatePreference('windSpeedUnit', 'mph')}
                >
                  mph
                </Button>
              </div>
            </div>
          </div>

          <Separator />

          {/* Notifications */}
          <div className="space-y-4">
            <Label>Notifications</Label>
            
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-sm">Enable Notifications</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Get alerts for severe weather
                </div>
              </div>
              <Switch
                checked={localPrefs.notifications.enabled}
                onCheckedChange={(checked) =>
                  updatePreference('notifications', {
                    ...localPrefs.notifications,
                    enabled: checked,
                  })
                }
              />
            </div>
          </div>

          <Separator />

          {/* Favorite Locations */}
          <div className="space-y-2">
            <Label>Favorite Locations</Label>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {localPrefs.favoriteLocations.length === 0 ? (
                <p className="text-xs">No favorite locations saved</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {localPrefs.favoriteLocations.map((location) => (
                    <div
                      key={location}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 rounded-full text-xs"
                    >
                      {location}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
