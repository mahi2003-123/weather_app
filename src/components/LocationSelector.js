import React, { useState, useEffect } from 'react';
import { MapPin, Search, Navigation } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import aiWeatherProbabilityService from '../services/aiWeatherProbabilityService';

// Component to handle map clicks
const MapClickHandler = ({ onLocationSelect }) => {
  useMapEvents({
    click: (e) => {
      const { lat, lng } = e.latlng;
      
      // Normalize coordinates to valid ranges
      const normalizedLat = Math.max(-90, Math.min(90, lat));
      const normalizedLng = ((lng + 180) % 360) - 180; // Normalize longitude to -180 to 180
      
      // Additional validation
      if (!isNaN(normalizedLat) && !isNaN(normalizedLng) && 
          normalizedLat >= -90 && normalizedLat <= 90 && 
          normalizedLng >= -180 && normalizedLng <= 180) {
        const location = {
          method: 'map',
          lat: normalizedLat,
          lon: normalizedLng,
          name: `${normalizedLat.toFixed(4)}, ${normalizedLng.toFixed(4)}`
        };
        onLocationSelect(location);
      } else {
        console.warn('Invalid coordinates from map click:', { lat, lng, normalizedLat, normalizedLng });
      }
    },
  });
  return null;
};

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const LocationSelector = ({ onLocationSelect, selectedLocation, onWeatherProbabilitiesUpdate }) => {
  const [inputMethod, setInputMethod] = useState('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [coordinates, setCoordinates] = useState({ lat: '', lon: '' });
  const [mapCenter, setMapCenter] = useState([40.7128, -74.0060]); // Default to NYC
  const [mapSearchQuery, setMapSearchQuery] = useState(''); // Search query for map

  // Update map center when location is selected from other methods
  useEffect(() => {
    if (selectedLocation && selectedLocation.method !== 'map') {
      setMapCenter([selectedLocation.lat, selectedLocation.lon]);
    }
  }, [selectedLocation]);

  // Calculate weather probabilities when location changes
  useEffect(() => {
    if (selectedLocation && onWeatherProbabilitiesUpdate) {
      calculateWeatherProbabilities();
    }
  }, [selectedLocation]);

  const calculateWeatherProbabilities = async () => {
    if (!selectedLocation || !onWeatherProbabilitiesUpdate) return;

    try {
      const probabilities = await aiWeatherProbabilityService.calculateWeatherProbabilities(selectedLocation);
      onWeatherProbabilitiesUpdate(probabilities);
    } catch (error) {
      console.error('Error calculating weather probabilities:', error);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // In a real implementation, this would use a geocoding service
      onLocationSelect({
        method: 'search',
        query: searchQuery,
        name: searchQuery,
        lat: 40.7128, // Placeholder coordinates for NYC
        lon: -74.0060
      });
    }
  };

  const handleCoordinateSubmit = (e) => {
    e.preventDefault();
    if (coordinates.lat && coordinates.lon) {
      const lat = parseFloat(coordinates.lat);
      const lon = parseFloat(coordinates.lon);
      
      // Validate coordinates
      if (lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180) {
        onLocationSelect({
          method: 'coordinates',
          lat: lat,
          lon: lon,
          name: `${coordinates.lat}, ${coordinates.lon}`
        });
      } else {
        alert('Invalid coordinates! Latitude must be between -90 and 90, longitude between -180 and 180.');
      }
    }
  };

  const handleMapClick = (lat, lon) => {
    onLocationSelect({
      method: 'map',
      lat,
      lon,
      name: `${lat.toFixed(4)}, ${lon.toFixed(4)}`
    });
  };

  const handleMapSearchSubmit = (e) => {
    e.preventDefault();
    if (mapSearchQuery.trim()) {
      // In a real implementation, this would use a geocoding service
      // For now, we'll use some predefined locations or default to NYC
      const searchResults = {
        'new york': { lat: 40.7128, lon: -74.0060, name: 'New York, NY' },
        'nyc': { lat: 40.7128, lon: -74.0060, name: 'New York, NY' },
        'los angeles': { lat: 34.0522, lon: -118.2437, name: 'Los Angeles, CA' },
        'la': { lat: 34.0522, lon: -118.2437, name: 'Los Angeles, CA' },
        'chicago': { lat: 41.8781, lon: -87.6298, name: 'Chicago, IL' },
        'miami': { lat: 25.7617, lon: -80.1918, name: 'Miami, FL' },
        'london': { lat: 51.5074, lon: -0.1278, name: 'London, UK' },
        'paris': { lat: 48.8566, lon: 2.3522, name: 'Paris, France' },
        'tokyo': { lat: 35.6762, lon: 139.6503, name: 'Tokyo, Japan' },
        'sydney': { lat: -33.8688, lon: 151.2093, name: 'Sydney, Australia' }
      };

      const query = mapSearchQuery.toLowerCase().trim();
      const result = searchResults[query];
      
      if (result) {
        onLocationSelect({
          method: 'search',
          lat: result.lat,
          lon: result.lon,
          name: result.name
        });
        setMapCenter([result.lat, result.lon]);
        setMapSearchQuery('');
      } else {
        // Default to NYC if not found
        onLocationSelect({
          method: 'search',
          lat: 40.7128,
          lon: -74.0060,
          name: `${mapSearchQuery} (using NYC coordinates)`
        });
        setMapCenter([40.7128, -74.0060]);
        setMapSearchQuery('');
      }
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
        <MapPin className="mr-2 text-blue-600" />
        Select Location
      </h2>
      
      {/* Input Method Selection */}
      <div className="flex space-x-2 mb-4">
        <button
          onClick={() => setInputMethod('search')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            inputMethod === 'search'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Search className="inline mr-1" size={16} />
          Search
        </button>
        <button
          onClick={() => setInputMethod('coordinates')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            inputMethod === 'coordinates'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Navigation className="inline mr-1" size={16} />
          Coordinates
        </button>
        <button
          onClick={() => setInputMethod('map')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            inputMethod === 'map'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <MapPin className="inline mr-1" size={16} />
          Map
        </button>
      </div>

      {/* Search Input */}
      {inputMethod === 'search' && (
        <form onSubmit={handleSearchSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location Name
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter city, state, or landmark..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
          >
            Search Location
          </button>
        </form>
      )}

      {/* Coordinate Input */}
      {inputMethod === 'coordinates' && (
        <form onSubmit={handleCoordinateSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Latitude
              </label>
              <input
                type="number"
                step="any"
                min="-90"
                max="90"
                value={coordinates.lat}
                onChange={(e) => setCoordinates({ ...coordinates, lat: e.target.value })}
                placeholder="e.g., 40.7128"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Longitude
              </label>
              <input
                type="number"
                step="any"
                min="-180"
                max="180"
                value={coordinates.lon}
                onChange={(e) => setCoordinates({ ...coordinates, lon: e.target.value })}
                placeholder="e.g., -74.0060"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
          >
            Use Coordinates
          </button>
        </form>
      )}

      {/* Interactive Map */}
      {inputMethod === 'map' && (
        <div className="space-y-4">
          {/* Map Search Bar */}
          <div className="flex gap-2">
            <form onSubmit={handleMapSearchSubmit} className="flex gap-2 flex-1">
              <input
                type="text"
                value={mapSearchQuery}
                onChange={(e) => setMapSearchQuery(e.target.value)}
                placeholder="Search for a city (e.g., New York, London, Tokyo, Paris, Sydney)..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center"
              >
                <Search size={16} className="mr-1" />
                Search
              </button>
            </form>
            <button
              onClick={() => setMapCenter([40.7128, -74.0060])}
              className="px-3 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors flex items-center"
              title="Reset map to New York"
            >
              <Navigation size={16} />
            </button>
          </div>
          
          <div className="rounded-lg overflow-hidden border border-gray-300" style={{ height: '400px' }}>
            <MapContainer
              center={mapCenter}
              zoom={10}
              style={{ height: '100%', width: '100%' }}
              className="z-0"
              maxBounds={[[-90, -180], [90, 180]]}
              maxBoundsViscosity={1.0}
              minZoom={2}
              maxZoom={18}
              scrollWheelZoom={true}
              doubleClickZoom={true}
              dragging={true}
              keyboard={true}
              touchZoom={true}
              zoomControl={true}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <ZoomControl position="topright" />
              <MapClickHandler onLocationSelect={onLocationSelect} />
              {selectedLocation && (
                <Marker position={[selectedLocation.lat, selectedLocation.lon]}>
                  <Popup>
                    <div className="text-center">
                      <strong>Selected Location</strong><br />
                      {selectedLocation.name}<br />
                      <small>
                        {selectedLocation.method === 'map' 
                          ? 'Click anywhere on the map to change location'
                          : 'Selected via ' + selectedLocation.method
                        }
                      </small>
                    </div>
                  </Popup>
                </Marker>
              )}
            </MapContainer>
          </div>
          <div className="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">
            <p><strong>Map Controls:</strong></p>
            <ul className="list-disc list-inside mt-1 space-y-1">
              <li><strong>Click</strong> anywhere on the map to select a location</li>
              <li><strong>Drag</strong> to pan around the map</li>
              <li><strong>Scroll</strong> or use +/- buttons to zoom in/out</li>
              <li><strong>Double-click</strong> to zoom in quickly</li>
              <li><strong>Search</strong> for cities using the search bar above</li>
            </ul>
            <p className="mt-2 text-xs text-gray-500">
              <strong>Searchable cities:</strong> New York, NYC, Los Angeles, LA, Chicago, Miami, London, Paris, Tokyo, Sydney
            </p>
          </div>
          
          {/* Quick location buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onLocationSelect({
                method: 'map',
                lat: 40.7128,
                lon: -74.0060,
                name: 'New York, NY'
              })}
              className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
            >
              📍 New York
            </button>
            <button
              onClick={() => onLocationSelect({
                method: 'map',
                lat: 34.0522,
                lon: -118.2437,
                name: 'Los Angeles, CA'
              })}
              className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
            >
              🌴 Los Angeles
            </button>
            <button
              onClick={() => onLocationSelect({
                method: 'map',
                lat: 41.8781,
                lon: -87.6298,
                name: 'Chicago, IL'
              })}
              className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
            >
              🏙️ Chicago
            </button>
            <button
              onClick={() => onLocationSelect({
                method: 'map',
                lat: 25.7617,
                lon: -80.1918,
                name: 'Miami, FL'
              })}
              className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
            >
              🏖️ Miami
            </button>
          </div>
        </div>
      )}

      {/* Selected Location Display */}
      {selectedLocation && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md">
          <p className="text-sm text-green-800">
            <strong>Selected:</strong> {selectedLocation.name}
          </p>
          <p className="text-xs text-green-600">
            Coordinates: {selectedLocation.lat.toFixed(4)}, {selectedLocation.lon.toFixed(4)}
          </p>
        </div>
      )}
    </div>
  );
};

export default LocationSelector;
