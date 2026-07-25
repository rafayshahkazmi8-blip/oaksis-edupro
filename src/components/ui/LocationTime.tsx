"use client";

import React, { useState, useEffect } from "react";
import { MapPin, Clock } from "lucide-react";

export default function LocationTime() {
  const [location, setLocation] = useState<{ city: string; country: string } | null>(null);
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const response = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
            );
            const data = await response.json();
            setLocation({
              city: data.city || data.locality || "Unknown",
              country: data.countryName || "Unknown"
            });
          } catch (error) {
            console.error("Error getting location:", error);
            setLocation({ city: "Unknown", country: "Unknown" });
          }
        },
        (error) => {
          console.error("Geolocation error:", error);
          setLocation({ city: "Unknown", country: "Unknown" });
        }
      );
    } else {
      setLocation({ city: "Unknown", country: "Unknown" });
    }

    // Update time every second
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const displayHours = hours % 12 || 12;
      setTime(`${displayHours}:${minutes} ${ampm}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2">
      {/* Location Box */}
      <div className="flex items-center gap-2 px-3 py-1.5 bg-primary-50 rounded-lg border border-primary-100">
        <MapPin className="w-4 h-4 text-primary" />
        <span className="text-xs font-bold text-primary">
          {location ? `${location.city}, ${location.country}` : "Loading..."}
        </span>
      </div>

      {/* Time Box */}
      <div className="flex items-center gap-2 px-3 py-1.5 bg-primary-50 rounded-lg border border-primary-100">
        <Clock className="w-4 h-4 text-primary" />
        <span className="text-xs font-bold text-primary">
          {time}
        </span>
      </div>
    </div>
  );
}
