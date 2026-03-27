export const celsiusToFahrenheit = (celsius: number): number => {
  return Math.round((celsius * 9 / 5) + 32);
};

export const fahrenheitToCelsius = (fahrenheit: number): number => {
  return Math.round((fahrenheit - 32) * 5 / 9);
};

export const kmhToMph = (kmh: number): number => {
  return Math.round(kmh * 0.621371);
};

export const mphToKmh = (mph: number): number => {
  return Math.round(mph / 0.621371);
};

export const getAQILevel = (aqi: number): { label: string; color: string } => {
  if (aqi <= 50) return { label: 'Good', color: 'text-green-600' };
  if (aqi <= 100) return { label: 'Moderate', color: 'text-yellow-600' };
  if (aqi <= 150) return { label: 'Unhealthy for Sensitive Groups', color: 'text-orange-600' };
  if (aqi <= 200) return { label: 'Unhealthy', color: 'text-red-600' };
  if (aqi <= 300) return { label: 'Very Unhealthy', color: 'text-purple-600' };
  return { label: 'Hazardous', color: 'text-red-800' };
};

export const getUVIndexLevel = (uvIndex: number): { label: string; color: string } => {
  if (uvIndex <= 2) return { label: 'Low', color: 'text-green-600' };
  if (uvIndex <= 5) return { label: 'Moderate', color: 'text-yellow-600' };
  if (uvIndex <= 7) return { label: 'High', color: 'text-orange-600' };
  if (uvIndex <= 10) return { label: 'Very High', color: 'text-red-600' };
  return { label: 'Extreme', color: 'text-purple-600' };
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`;
};

export const getWeatherTip = (condition: string, uvIndex: number): string => {
  const tips: Record<string, string> = {
    'Rainy': 'Don\'t forget your umbrella! Roads may be slippery.',
    'Rain': 'Heavy rain expected. Avoid unnecessary travel.',
    'Sunny': uvIndex > 6 ? 'Apply sunscreen and stay hydrated!' : 'Perfect day to enjoy the outdoors!',
    'Cloudy': 'Good day for outdoor activities without strong sun.',
    'Partly Cloudy': 'Mix of sun and clouds - a pleasant day ahead!',
    'Snowy': 'Winter weather advisory. Drive carefully and dress warmly.',
  };

  return tips[condition] || 'Stay weather aware!';
};
