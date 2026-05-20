"use client";

import { MapPin } from "lucide-react";
import { useSearchStore } from "@/store/search-store";
import { motion } from "framer-motion";

export function MapView() {
  const { results, selectedPlace } = useSearchStore();

  return (
    <div className="relative w-full h-full bg-muted/30 overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
          <p className="text-muted-foreground">Map view coming soon</p>
        </div>
      </div>

      {results.map((place) => (
        <motion.div
          key={place.id}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-full ${
            selectedPlace?.id === place.id ? "z-10" : "z-0"
          }`}
          style={{
            left: `${((place.lng + 180) / 360) * 100}%`,
            top: `${((90 - place.lat) / 180) * 100}%`,
          }}
        >
          <div
            className={`px-3 py-1.5 rounded-xl shadow-md text-xs font-medium whitespace-nowrap ${
              selectedPlace?.id === place.id
                ? "bg-primary text-primary-foreground"
                : "bg-card text-card-foreground"
            }`}
          >
            {place.name}
          </div>
          <div
            className={`w-3 h-3 mx-auto rotate-45 -mt-1.5 ${
              selectedPlace?.id === place.id ? "bg-primary" : "bg-card"
            }`}
          />
        </motion.div>
      ))}
    </div>
  );
}
