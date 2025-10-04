import React, { useState } from 'react';
import './App.css';
import LocationSelector from './components/LocationSelector';
import WeatherQuery from './components/WeatherQuery';
import ResultsDisplay from './components/ResultsDisplay';
import DataDownload from './components/DataDownload';
import nasaWeatherService from './services/nasaWeatherService';

function App() {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [queryResults, setQueryResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [weatherProbabilities, setWeatherProbabilities] = useState(null);

  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
    setQueryResults(null); // Clear previous results when location changes
    setError(null);
    setWeatherProbabilities(null); // Clear previous weather probabilities
  };

  const handleWeatherProbabilitiesUpdate = (probabilities) => {
    setWeatherProbabilities(probabilities);
  };

  const handleQuerySubmit = async (query) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const results = await nasaWeatherService.analyzeWeatherConditions(query);
      setQueryResults(results);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = (data) => {
    // This will be handled by the DataDownload component
    console.log('Download requested for:', data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="text-2xl mr-3">🌦️</div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">NASA Weather Dashboard</h1>
                <p className="text-sm text-gray-600">Personalized weather analysis for outdoor activities</p>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              Powered by NASA Earth Observation Data
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Input Forms */}
          <div className="space-y-6">
            <LocationSelector 
              onLocationSelect={handleLocationSelect}
              selectedLocation={selectedLocation}
              onWeatherProbabilitiesUpdate={handleWeatherProbabilitiesUpdate}
            />
            
            {selectedLocation && (
              <WeatherQuery 
                onQuerySubmit={handleQuerySubmit}
                selectedLocation={selectedLocation}
              />
            )}
          </div>

          {/* Right Column - Results */}
          <div className="space-y-6">
            {isLoading && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                  <span className="ml-3 text-gray-600">Analyzing weather conditions...</span>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="bg-red-50 border border-red-200 rounded-md p-4">
                  <div className="flex">
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-red-800">Error</h3>
                      <div className="mt-2 text-sm text-red-700">
                        <p>{error}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Weather Probabilities Display */}
            {weatherProbabilities && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <span className="text-2xl mr-2">🤖</span>
                  AI Weather Probabilities
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {weatherProbabilities.map((item, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-gray-700">{item.condition}</span>
                        <span className="text-2xl font-bold text-blue-600">{item.probability}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${item.probability}%` }}
                        ></div>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">{item.description}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-xs text-gray-500 text-center">
                  Powered by AI/ML Weather Prediction Models
                </div>
              </div>
            )}

            {!isLoading && !error && (
              <>
                <ResultsDisplay 
                  queryResults={queryResults}
                  onDownload={handleDownload}
                />
                
                {queryResults && (
                  <DataDownload 
                    queryResults={queryResults}
                    onDownload={handleDownload}
                  />
                )}
              </>
            )}
          </div>
        </div>

        {/* Instructions */}
        {!selectedLocation && (
          <div className="mt-8 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">How to Use This AI-Powered Weather Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl mb-2">📍</div>
                <h3 className="font-medium text-gray-700 mb-2">1. Select Location</h3>
                <p className="text-sm text-gray-600">Choose your location by searching, entering coordinates, or clicking on the interactive map.</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🤖</div>
                <h3 className="font-medium text-gray-700 mb-2">2. AI Weather Analysis</h3>
                <p className="text-sm text-gray-600">Get instant AI-powered weather probabilities for very hot, very cold, and other conditions.</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">📊</div>
                <h3 className="font-medium text-gray-700 mb-2">3. View Results</h3>
                <p className="text-sm text-gray-600">See detailed weather analysis and download data for further use.</p>
              </div>
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">🤖 AI Features</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
                <div>
                  <strong>Weather Probabilities:</strong> AI-powered probability calculations for very hot, very cold, windy, wet conditions
                </div>
                <div>
                  <strong>Location Intelligence:</strong> Automatic country/region detection from map coordinates
                </div>
                <div>
                  <strong>ML Models:</strong> Machine learning algorithms for accurate weather predictions
                </div>
                <div>
                  <strong>Real-time Analysis:</strong> Instant weather probability updates when selecting locations
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-500">
            <p>This application uses NASA Earth observation data and AI-powered climate analysis.</p>
            <p className="mt-1">Powered by machine learning algorithms for intelligent weather insights and risk assessment.</p>
            <p className="mt-1">Data is for informational purposes only. Always check real-time weather forecasts.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
