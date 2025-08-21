import React, { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MapPin, Key, Save } from 'lucide-react';

interface GoogleMapProps {
  address: string;
  title: string;
  coordinates?: { lat: number; lng: number };
}

const GoogleMap: React.FC<GoogleMapProps> = ({ 
  address, 
  title, 
  coordinates = { lat: 18.6161, lng: 73.7286 } // Default to Pune coordinates
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [apiKey, setApiKey] = useState<string>('');
  const [showApiKeyInput, setShowApiKeyInput] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    // Check if API key exists in localStorage
    const savedApiKey = localStorage.getItem('google_maps_api_key');
    if (savedApiKey) {
      setApiKey(savedApiKey);
      initializeMap(savedApiKey);
    } else {
      setShowApiKeyInput(true);
    }
  }, []);

  const initializeMap = async (key: string) => {
    if (!mapRef.current || !key) return;

    setIsLoading(true);
    try {
      const loader = new Loader({
        apiKey: key,
        version: 'weekly',
        libraries: ['places']
      });

      const google = await loader.load();
      
      const mapInstance = new google.maps.Map(mapRef.current, {
        center: coordinates,
        zoom: 15,
        styles: [
          {
            featureType: 'all',
            elementType: 'geometry.fill',
            stylers: [{ color: '#f5f5f5' }]
          },
          {
            featureType: 'water',
            elementType: 'geometry',
            stylers: [{ color: '#e9e9e9' }, { lightness: 17 }]
          },
          {
            featureType: 'administrative',
            elementType: 'labels.text.fill',
            stylers: [{ color: '#444444' }]
          },
          {
            featureType: 'road',
            elementType: 'geometry',
            stylers: [{ color: '#ffffff' }, { lightness: 18 }]
          }
        ]
      });

      // Add marker
      new google.maps.Marker({
        position: coordinates,
        map: mapInstance,
        title: title,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 8,
          fillColor: '#10b981', // adinos-green
          fillOpacity: 1,
          strokeColor: '#ffffff',
          strokeWeight: 2
        }
      });

      // Add info window
      const infoWindow = new google.maps.InfoWindow({
        content: `
          <div style="padding: 10px;">
            <h3 style="margin: 0 0 8px 0; color: #1e3a8a; font-weight: bold;">${title}</h3>
            <p style="margin: 0; color: #6b7280;">${address}</p>
          </div>
        `
      });

      const marker = new google.maps.Marker({
        position: coordinates,
        map: mapInstance,
        title: title
      });

      marker.addListener('click', () => {
        infoWindow.open(mapInstance, marker);
      });

      setMap(mapInstance);
    } catch (error) {
      console.error('Error loading Google Maps:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveApiKey = () => {
    if (apiKey.trim()) {
      localStorage.setItem('google_maps_api_key', apiKey.trim());
      setShowApiKeyInput(false);
      initializeMap(apiKey.trim());
    }
  };

  const handleResetApiKey = () => {
    localStorage.removeItem('google_maps_api_key');
    setApiKey('');
    setShowApiKeyInput(true);
    setMap(null);
  };

  if (showApiKeyInput) {
    return (
      <Card className="shadow-2xl border-0 overflow-hidden">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-adinos-green rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Key className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-adinos-navy mb-2">Google Maps API Key Required</h3>
            <p className="text-gray-600 mb-6">
              To display the interactive map, please enter your Google Maps API key. 
              You can get one from the <a href="https://developers.google.com/maps/documentation/javascript/get-api-key" target="_blank" rel="noopener noreferrer" className="text-adinos-green hover:underline">Google Cloud Console</a>.
            </p>
          </div>
          
          <div className="max-w-md mx-auto space-y-4">
            <div className="space-y-2">
              <Label htmlFor="apiKey" className="text-sm font-semibold text-adinos-navy">
                Google Maps API Key
              </Label>
              <Input
                id="apiKey"
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter your Google Maps API key"
                className="h-12 border-gray-300 focus:border-adinos-green focus:ring-adinos-green"
              />
            </div>
            <Button 
              onClick={handleSaveApiKey}
              disabled={!apiKey.trim()}
              className="w-full h-12 bg-adinos-green hover:bg-emerald-600 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg"
            >
              <Save className="mr-2 w-5 h-5" />
              Save & Load Map
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-2xl border-0 overflow-hidden">
      <CardContent className="p-0">
        <div className="relative">
          {isLoading && (
            <div className="absolute inset-0 bg-white/90 z-10 flex items-center justify-center">
              <div className="text-center">
                <div className="w-8 h-8 border-4 border-adinos-green border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                <p className="text-sm text-gray-600">Loading map...</p>
              </div>
            </div>
          )}
          <div 
            ref={mapRef} 
            className="w-full h-96"
            style={{ minHeight: '400px' }}
          />
          <Button
            onClick={handleResetApiKey}
            className="absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-700 border border-gray-300 text-xs px-3 py-2"
            size="sm"
          >
            Change API Key
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default GoogleMap;