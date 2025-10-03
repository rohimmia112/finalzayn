import { useEffect, useState } from "react";

interface Weather {
  temp: string;
  condition: string;
  location: string;
}

const WeatherWidget = () => {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Fetch Toronto weather directly
        const response = await fetch("https://wttr.in/Toronto,Canada?format=j1");
        const data = await response.json();
        
        setWeather({
          temp: `${data.current_condition[0].temp_C}°C`,
          condition: data.current_condition[0].weatherDesc[0].value,
          location: "Toronto",
        });
      } catch (error) {
        // If offline or API fails, show fallback
        setWeather({
          temp: "—",
          condition: "Offline",
          location: "Toronto",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  if (loading) {
    return (
      <div className="backdrop-blur-md bg-accent/30 border border-border px-6 py-3 text-sm">
        Loading weather...
      </div>
    );
  }

  if (!weather) return null;

  return (
    <div className="backdrop-blur-md bg-accent/30 border border-border px-6 py-3 text-sm">
      <div className="flex items-center gap-3">
        <span className="text-secondary">{weather.location}</span>
        <span className="text-primary font-medium">{weather.temp}</span>
        <span className="text-secondary">{weather.condition}</span>
      </div>
    </div>
  );
};

export default WeatherWidget;
