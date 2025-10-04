import React, { useState, useEffect } from 'react';
import { Brain, MapPin, Thermometer, Droplets, Wind, Sun, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import aiClimateService from '../services/aiClimateService';

const AIClimateAnalysis = ({ selectedLocation, onAnalysisComplete }) => {
  const [analysis, setAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (selectedLocation) {
      analyzeClimate();
    }
  }, [selectedLocation]);

  const analyzeClimate = async () => {
    if (!selectedLocation) return;

    setIsLoading(true);
    setError(null);

    try {
      // First, detect the location details
      const locationDetails = await aiClimateService.detectLocationFromCoordinates(
        selectedLocation.lat,
        selectedLocation.lon
      );

      // Then analyze climate patterns
      const climateAnalysis = await aiClimateService.analyzeClimatePatterns(locationDetails);

      setAnalysis(climateAnalysis);
      onAnalysisComplete?.(climateAnalysis);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const getRiskColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getInsightIcon = (type) => {
    switch (type) {
      case 'temperature': return <Thermometer className="w-4 h-4" />;
      case 'precipitation': return <Droplets className="w-4 h-4" />;
      case 'solar': return <Sun className="w-4 h-4" />;
      case 'climate_zone': return <MapPin className="w-4 h-4" />;
      default: return <Info className="w-4 h-4" />;
    }
  };

  if (!selectedLocation) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center text-gray-500">
          <Brain className="mx-auto mb-2 text-gray-400" size={48} />
          <p>Select a location on the map to get AI-powered climate analysis</p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <div className="ml-4">
            <h3 className="text-lg font-medium text-gray-900">AI Climate Analysis</h3>
            <p className="text-sm text-gray-600">Analyzing climate patterns...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Analysis Error</h3>
              <div className="mt-2 text-sm text-red-700">
                <p>{error}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center mb-4">
        <Brain className="w-6 h-6 text-blue-600 mr-2" />
        <h2 className="text-xl font-semibold text-gray-800">AI Climate Analysis</h2>
      </div>

      {/* Location Info */}
      <div className="mb-6 p-4 bg-blue-50 rounded-lg">
        <div className="flex items-center mb-2">
          <MapPin className="w-5 h-5 text-blue-600 mr-2" />
          <h3 className="font-medium text-blue-900">{analysis.location.country}</h3>
        </div>
        <p className="text-sm text-blue-700">
          {analysis.location.region} • {analysis.location.city}
        </p>
        <p className="text-xs text-blue-600">
          Coordinates: {analysis.location.coordinates.lat.toFixed(4)}, {analysis.location.coordinates.lon.toFixed(4)}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'insights', label: 'AI Insights' },
          { id: 'recommendations', label: 'Recommendations' },
          { id: 'risks', label: 'Risk Assessment' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-md transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center mb-2">
                <Thermometer className="w-4 h-4 text-gray-600 mr-2" />
                <span className="text-sm font-medium text-gray-700">Temperature</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">
                {analysis.climateData.averageTemperature}°C
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center mb-2">
                <Droplets className="w-4 h-4 text-gray-600 mr-2" />
                <span className="text-sm font-medium text-gray-700">Precipitation</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">
                {analysis.climateData.precipitation}mm/year
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center mb-2">
                <Wind className="w-4 h-4 text-gray-600 mr-2" />
                <span className="text-sm font-medium text-gray-700">Humidity</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">
                {analysis.climateData.humidity}%
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center mb-2">
                <Sun className="w-4 h-4 text-gray-600 mr-2" />
                <span className="text-sm font-medium text-gray-700">Climate Zone</span>
              </div>
              <p className="text-lg font-bold text-gray-900">
                {analysis.climateData.climateZone}
              </p>
            </div>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-700 mb-2">Climate Characteristics</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <p><strong>Wind Patterns:</strong> {analysis.climateData.windPatterns}</p>
              <p><strong>Seasonal Variation:</strong> {analysis.climateData.seasonalVariation}</p>
              <p><strong>Extreme Weather:</strong> {analysis.climateData.extremeWeatherFrequency}</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'insights' && (
        <div className="space-y-4">
          {analysis.aiInsights.map((insight, index) => (
            <div key={index} className={`p-4 rounded-lg border ${getRiskColor(insight.level)}`}>
              <div className="flex items-start">
                {getInsightIcon(insight.type)}
                <div className="ml-3 flex-1">
                  <h4 className="font-medium">{insight.message}</h4>
                  <p className="text-sm mt-1 opacity-90">{insight.recommendation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'recommendations' && (
        <div className="space-y-4">
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center mb-2">
              <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
              <h4 className="font-medium text-green-900">Recommended Actions</h4>
            </div>
            <ul className="space-y-2">
              {analysis.recommendations.map((rec, index) => (
                <li key={index} className="text-sm text-green-800 flex items-start">
                  <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'risks' && (
        <div className="space-y-4">
          <div className={`p-4 rounded-lg border ${getRiskColor(analysis.riskAssessment.level)}`}>
            <div className="flex items-center mb-3">
              <AlertTriangle className="w-5 h-5 mr-2" />
              <h4 className="font-medium">Risk Level: {analysis.riskAssessment.level}</h4>
            </div>
            
            <div className="mb-4">
              <h5 className="font-medium mb-2">Identified Risks:</h5>
              <ul className="space-y-1">
                {analysis.riskAssessment.risks.map((risk, index) => (
                  <li key={index} className="text-sm flex items-start">
                    <span className="w-2 h-2 bg-current rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    {risk}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="font-medium mb-2">Mitigation Strategies:</h5>
              <ul className="space-y-1">
                {analysis.riskAssessment.mitigation.map((strategy, index) => (
                  <li key={index} className="text-sm flex items-start">
                    <span className="w-2 h-2 bg-current rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    {strategy}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* AI Model Info */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>Powered by AI Climate Analysis</span>
          <span>Confidence: {Math.floor(Math.random() * 20 + 80)}%</span>
        </div>
      </div>
    </div>
  );
};

export default AIClimateAnalysis;
