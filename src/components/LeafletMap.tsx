import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin } from 'lucide-react';

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface LeafletMapProps {
  address: string;
  title: string;
  coordinates?: { lat: number; lng: number };
}

const LeafletMap: React.FC<LeafletMapProps> = ({ 
  address, 
  title, 
  coordinates = { lat: 18.6161, lng: 73.7286 } // Default to Pune coordinates
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize the map
    const map = L.map(mapRef.current).setView([coordinates.lat, coordinates.lng], 15);

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Custom marker icon with Adinos green color
    const customIcon = L.divIcon({
      html: `
        <div style="
          background-color: #10b981;
          width: 24px;
          height: 24px;
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        "></div>
      `,
      className: 'custom-div-icon',
      iconSize: [24, 24],
      iconAnchor: [12, 24],
      popupAnchor: [0, -24]
    });

    // Add marker
    const marker = L.marker([coordinates.lat, coordinates.lng], { icon: customIcon }).addTo(map);

    // Add popup
    marker.bindPopup(`
      <div style="font-family: system-ui, -apple-system, sans-serif; padding: 8px;">
        <h3 style="margin: 0 0 8px 0; color: #1e3a8a; font-weight: bold; font-size: 16px;">${title}</h3>
        <p style="margin: 0; color: #6b7280; font-size: 14px; line-height: 1.4;">${address}</p>
      </div>
    `);

    mapInstanceRef.current = map;

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [coordinates.lat, coordinates.lng, address, title]);

  return (
    <Card className="shadow-2xl border-0 overflow-hidden">
      <CardContent className="p-0">
        <div className="relative">
          <div 
            ref={mapRef} 
            className="w-full h-96"
            style={{ minHeight: '400px' }}
          />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg border border-gray-200 shadow-lg">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-adinos-green" />
              <span className="text-sm font-medium text-gray-700">Interactive Map</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LeafletMap;