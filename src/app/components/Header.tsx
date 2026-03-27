import { useState } from 'react';
import { Search, Cloud, Settings, MapPin, Star } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from './ui/popover';
import { searchLocations } from '../data/mockWeatherData';

interface HeaderProps {
  currentLocation: string;
  onLocationChange: (location: string) => void;
  onSettingsClick: () => void;
  favoriteLocations: string[];
  onToggleFavorite: (location: string) => void;
}

export function Header({
  currentLocation,
  onLocationChange,
  onSettingsClick,
  favoriteLocations,
  onToggleFavorite,
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    const results = searchLocations(value);
    setSuggestions(results);
  };

  const handleSearchFocus = () => {
    setSearchOpen(true);
    if (searchQuery === '') {
      // Show all cities when focused without typing
      setSuggestions(searchLocations(''));
    }
  };

  const handleLocationSelect = (location: string) => {
    onLocationChange(location);
    setSearchQuery('');
    setSuggestions([]);
    setSearchOpen(false);
  };

  const isFavorite = favoriteLocations.includes(currentLocation);

  return (
    <header className="border-b bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Cloud className="size-8 text-blue-600" />
            <div>
              <h1 className="font-bold text-xl">Weather Insights</h1>
              <p className="text-xs text-gray-600 dark:text-gray-400">Real-time forecasts</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md">
            <Popover open={searchOpen} onOpenChange={setSearchOpen}>
              <PopoverTrigger asChild>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-500" />
                  <Input
                    type="text"
                    placeholder="Search city..."
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    onFocus={handleSearchFocus}
                    className="pl-10"
                  />
                </div>
              </PopoverTrigger>
              {suggestions.length > 0 && (
                <PopoverContent className="w-80 p-2 max-h-80 overflow-y-auto" align="start">
                  <div className="text-xs text-gray-600 dark:text-gray-400 px-3 py-2 font-semibold">
                    {searchQuery ? `Results for "${searchQuery}"` : 'All Cities'}
                  </div>
                  <div className="space-y-1">
                    {suggestions.slice(0, 20).map((location) => (
                      <Button
                        key={location}
                        variant="ghost"
                        className="w-full justify-start"
                        onClick={() => handleLocationSelect(location)}
                      >
                        <MapPin className="mr-2 size-4" />
                        {location}
                      </Button>
                    ))}
                    {suggestions.length > 20 && (
                      <div className="text-xs text-gray-500 px-3 py-2 text-center">
                        +{suggestions.length - 20} more cities. Type to refine search.
                      </div>
                    )}
                  </div>
                </PopoverContent>
              )}
            </Popover>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onToggleFavorite(currentLocation)}
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Star className={`size-5 ${isFavorite ? 'fill-yellow-500 text-yellow-500' : ''}`} />
            </Button>
            <Button variant="ghost" size="icon" onClick={onSettingsClick}>
              <Settings className="size-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}