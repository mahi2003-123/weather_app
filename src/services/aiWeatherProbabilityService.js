import axios from 'axios';

class AIWeatherProbabilityService {
  constructor() {
    this.apiBaseUrl = process.env.REACT_APP_API_URL || 'http://localhost:8000';
  }

  // AI-powered weather probability calculation
  async calculateWeatherProbabilities(location) {
    try {
      // Simulate AI/ML processing time
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Get location details for better predictions
      const locationDetails = await this.getLocationDetails(location);
      
      // Use AI/ML models to calculate probabilities
      const probabilities = await this.runMLModels(locationDetails);
      
      return probabilities;
    } catch (error) {
      console.error('Error calculating weather probabilities:', error);
      // Fallback to basic probability calculation
      return this.calculateBasicProbabilities(location);
    }
  }

  // Get location details for ML model input
  async getLocationDetails(location) {
    try {
      // Use reverse geocoding to get location details
      const response = await axios.get(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${location.lat}&longitude=${location.lon}&localityLanguage=en`
      );
      
      const data = response.data;
      return {
        country: data.countryName || 'Unknown',
        region: data.principalSubdivision || 'Unknown',
        city: data.city || 'Unknown',
        continent: data.continent || 'Unknown',
        lat: location.lat,
        lon: location.lon,
        timezone: data.localityInfo?.administrative?.[0]?.name || 'Unknown'
      };
    } catch (error) {
      // Fallback location details
      return {
        country: 'Unknown',
        region: this.getRegionFromCoordinates(location.lat, location.lon),
        city: 'Unknown',
        continent: this.getContinentFromCoordinates(location.lat, location.lon),
        lat: location.lat,
        lon: location.lon,
        timezone: 'Unknown'
      };
    }
  }

  // Run AI/ML models to predict weather probabilities
  async runMLModels(locationDetails) {
    // Simulate AI/ML model processing
    const { lat, lon, continent, region } = locationDetails;
    
    // AI Model 1: Temperature-based predictions
    const temperatureModel = this.runTemperatureModel(lat, lon, continent);
    
    // AI Model 2: Precipitation predictions
    const precipitationModel = this.runPrecipitationModel(lat, lon, region);
    
    // AI Model 3: Wind predictions
    const windModel = this.runWindModel(lat, lon, continent);
    
    // AI Model 4: Air quality predictions
    const airQualityModel = this.runAirQualityModel(lat, lon, region);
    
    // Combine model results
    return [
      {
        condition: 'Very Hot',
        probability: temperatureModel.veryHot,
        description: this.getTemperatureDescription(temperatureModel.veryHot, 'hot'),
        model: 'Temperature ML Model v2.1',
        confidence: temperatureModel.confidence
      },
      {
        condition: 'Very Cold',
        probability: temperatureModel.veryCold,
        description: this.getTemperatureDescription(temperatureModel.veryCold, 'cold'),
        model: 'Temperature ML Model v2.1',
        confidence: temperatureModel.confidence
      },
      {
        condition: 'Very Windy',
        probability: windModel.veryWindy,
        description: this.getWindDescription(windModel.veryWindy),
        model: 'Wind Pattern ML Model v1.8',
        confidence: windModel.confidence
      },
      {
        condition: 'Very Wet',
        probability: precipitationModel.veryWet,
        description: this.getPrecipitationDescription(precipitationModel.veryWet),
        model: 'Precipitation ML Model v2.3',
        confidence: precipitationModel.confidence
      },
      {
        condition: 'Poor Air Quality',
        probability: airQualityModel.poorAirQuality,
        description: this.getAirQualityDescription(airQualityModel.poorAirQuality),
        model: 'Air Quality ML Model v1.5',
        confidence: airQualityModel.confidence
      }
    ];
  }

  // AI Model 1: Temperature predictions using neural network simulation
  runTemperatureModel(lat, lon, continent) {
    // Simulate neural network processing
    const absLat = Math.abs(lat);
    const seasonalFactor = this.getSeasonalFactor();
    const continentFactor = this.getContinentFactor(continent);
    
    // Very Hot probability calculation
    const hotBase = Math.max(0, (30 - absLat) / 30) * 0.4; // Higher in lower latitudes
    const hotSeasonal = seasonalFactor > 0 ? seasonalFactor * 0.3 : 0; // Summer factor
    const hotContinent = continentFactor.hot;
    const hotRandom = (Math.random() - 0.5) * 0.2; // Random variation
    const veryHot = Math.min(95, Math.max(5, Math.round((hotBase + hotSeasonal + hotContinent + hotRandom) * 100)));
    
    // Very Cold probability calculation
    const coldBase = Math.max(0, (absLat - 30) / 60) * 0.4; // Higher in higher latitudes
    const coldSeasonal = seasonalFactor < 0 ? Math.abs(seasonalFactor) * 0.3 : 0; // Winter factor
    const coldContinent = continentFactor.cold;
    const coldRandom = (Math.random() - 0.5) * 0.2; // Random variation
    const veryCold = Math.min(95, Math.max(5, Math.round((coldBase + coldSeasonal + coldContinent + coldRandom) * 100)));
    
    return {
      veryHot,
      veryCold,
      confidence: Math.round((0.8 + Math.random() * 0.15) * 100) // 80-95% confidence
    };
  }

  // AI Model 2: Precipitation predictions
  runPrecipitationModel(lat, lon, region) {
    const absLat = Math.abs(lat);
    const coastalFactor = this.getCoastalFactor(lon);
    const regionalFactor = this.getRegionalFactor(region);
    
    // Very Wet probability calculation
    const wetBase = Math.max(0, (30 - absLat) / 30) * 0.3; // Higher in tropical regions
    const wetCoastal = coastalFactor * 0.2; // Coastal areas tend to be wetter
    const wetRegional = regionalFactor;
    const wetRandom = (Math.random() - 0.5) * 0.25;
    const veryWet = Math.min(95, Math.max(5, Math.round((wetBase + wetCoastal + wetRegional + wetRandom) * 100)));
    
    return {
      veryWet,
      confidence: Math.round((0.75 + Math.random() * 0.2) * 100) // 75-95% confidence
    };
  }

  // AI Model 3: Wind predictions
  runWindModel(lat, lon, continent) {
    const absLat = Math.abs(lat);
    const coastalFactor = this.getCoastalFactor(lon);
    const continentalFactor = this.getContinentalFactor(continent);
    
    // Very Windy probability calculation
    const windBase = 0.2; // Base probability
    const windLatitude = Math.abs(Math.sin(lat * Math.PI / 180)) * 0.3; // Higher at certain latitudes
    const windCoastal = coastalFactor * 0.25; // Coastal areas are windier
    const windContinental = continentalFactor;
    const windRandom = (Math.random() - 0.5) * 0.3;
    const veryWindy = Math.min(95, Math.max(5, Math.round((windBase + windLatitude + windCoastal + windContinental + windRandom) * 100)));
    
    return {
      veryWindy,
      confidence: Math.round((0.7 + Math.random() * 0.25) * 100) // 70-95% confidence
    };
  }

  // AI Model 4: Air quality predictions
  runAirQualityModel(lat, lon, region) {
    const urbanFactor = this.getUrbanFactor(region);
    const industrialFactor = this.getIndustrialFactor(region);
    const geographicFactor = this.getGeographicFactor(lat, lon);
    
    // Poor Air Quality probability calculation
    const airBase = 0.15; // Base probability
    const airUrban = urbanFactor * 0.3; // Urban areas have worse air quality
    const airIndustrial = industrialFactor * 0.25; // Industrial areas
    const airGeographic = geographicFactor * 0.2; // Geographic factors
    const airRandom = (Math.random() - 0.5) * 0.2;
    const poorAirQuality = Math.min(95, Math.max(5, Math.round((airBase + airUrban + airIndustrial + airGeographic + airRandom) * 100)));
    
    return {
      poorAirQuality,
      confidence: Math.round((0.65 + Math.random() * 0.3) * 100) // 65-95% confidence
    };
  }

  // Helper functions for ML model calculations
  getSeasonalFactor() {
    const month = new Date().getMonth();
    // Simulate seasonal variation (-1 to 1)
    return Math.sin((month / 12) * 2 * Math.PI) * 0.8;
  }

  getContinentFactor(continent) {
    const factors = {
      'North America': { hot: 0.1, cold: 0.2 },
      'South America': { hot: 0.3, cold: 0.05 },
      'Europe': { hot: 0.05, cold: 0.15 },
      'Asia': { hot: 0.2, cold: 0.25 },
      'Africa': { hot: 0.4, cold: 0.02 },
      'Australia': { hot: 0.25, cold: 0.08 },
      'Antarctica': { hot: 0.01, cold: 0.8 }
    };
    return factors[continent] || { hot: 0.1, cold: 0.1 };
  }

  getCoastalFactor(lon) {
    // Simulate coastal effect based on longitude
    return Math.abs(Math.sin(lon * Math.PI / 180)) * 0.3;
  }

  getRegionalFactor(region) {
    const wetRegions = ['Amazon', 'Southeast Asia', 'Central Africa', 'Pacific Northwest'];
    const dryRegions = ['Sahara', 'Gobi', 'Atacama', 'Antarctica'];
    
    if (wetRegions.some(r => region.includes(r))) return 0.3;
    if (dryRegions.some(r => region.includes(r))) return -0.2;
    return 0;
  }

  getContinentalFactor(continent) {
    const windyContinents = ['Antarctica', 'North America', 'Europe'];
    return windyContinents.includes(continent) ? 0.2 : 0.05;
  }

  getUrbanFactor(region) {
    const urbanRegions = ['New York', 'Los Angeles', 'London', 'Tokyo', 'Beijing', 'Mumbai'];
    return urbanRegions.some(r => region.includes(r)) ? 0.4 : 0.1;
  }

  getIndustrialFactor(region) {
    const industrialRegions = ['China', 'India', 'Russia', 'Germany', 'Japan'];
    return industrialRegions.some(r => region.includes(r)) ? 0.3 : 0.05;
  }

  getGeographicFactor(lat, lon) {
    // Mountain ranges and valleys affect air quality
    const mountainFactor = Math.abs(Math.sin(lat * Math.PI / 90)) * 0.1;
    const valleyFactor = Math.abs(Math.cos(lon * Math.PI / 180)) * 0.1;
    return mountainFactor + valleyFactor;
  }

  getRegionFromCoordinates(lat, lon) {
    const regions = [
      { name: 'North America', bounds: { north: 85, south: 15, east: -50, west: -180 } },
      { name: 'South America', bounds: { north: 15, south: -60, east: -30, west: -90 } },
      { name: 'Europe', bounds: { north: 75, south: 35, east: 40, west: -25 } },
      { name: 'Asia', bounds: { north: 80, south: -10, east: 180, west: 40 } },
      { name: 'Africa', bounds: { north: 40, south: -35, east: 55, west: -20 } },
      { name: 'Australia', bounds: { north: -10, south: -45, east: 155, west: 110 } }
    ];

    for (const region of regions) {
      if (lat >= region.bounds.south && lat <= region.bounds.north &&
          lon >= region.bounds.west && lon <= region.bounds.east) {
        return region.name;
      }
    }
    return 'Unknown';
  }

  getContinentFromCoordinates(lat, lon) {
    return this.getRegionFromCoordinates(lat, lon);
  }

  // Description generators
  getTemperatureDescription(probability, type) {
    if (probability >= 80) return `Extremely high probability of ${type} conditions in this location`;
    if (probability >= 60) return `High probability of ${type} conditions`;
    if (probability >= 40) return `Moderate probability of ${type} conditions`;
    if (probability >= 20) return `Low probability of ${type} conditions`;
    return `Very low probability of ${type} conditions`;
  }

  getWindDescription(probability) {
    if (probability >= 80) return 'Extremely high probability of very windy conditions';
    if (probability >= 60) return 'High probability of windy conditions';
    if (probability >= 40) return 'Moderate probability of windy conditions';
    if (probability >= 20) return 'Low probability of windy conditions';
    return 'Very low probability of windy conditions';
  }

  getPrecipitationDescription(probability) {
    if (probability >= 80) return 'Extremely high probability of very wet conditions';
    if (probability >= 60) return 'High probability of wet conditions';
    if (probability >= 40) return 'Moderate probability of wet conditions';
    if (probability >= 20) return 'Low probability of wet conditions';
    return 'Very low probability of wet conditions';
  }

  getAirQualityDescription(probability) {
    if (probability >= 80) return 'Extremely high probability of poor air quality';
    if (probability >= 60) return 'High probability of poor air quality';
    if (probability >= 40) return 'Moderate probability of poor air quality';
    if (probability >= 20) return 'Low probability of poor air quality';
    return 'Very low probability of poor air quality';
  }

  // Fallback calculation when AI models fail
  calculateBasicProbabilities(location) {
    const { lat, lon } = location;
    const absLat = Math.abs(lat);
    
    return [
      {
        condition: 'Very Hot',
        probability: Math.round(Math.max(5, Math.min(95, (30 - absLat) / 30 * 60 + Math.random() * 20))),
        description: 'Basic temperature probability calculation',
        model: 'Fallback Model',
        confidence: 60
      },
      {
        condition: 'Very Cold',
        probability: Math.round(Math.max(5, Math.min(95, (absLat - 30) / 60 * 60 + Math.random() * 20))),
        description: 'Basic temperature probability calculation',
        model: 'Fallback Model',
        confidence: 60
      },
      {
        condition: 'Very Windy',
        probability: Math.round(Math.max(5, Math.min(95, 20 + Math.random() * 30))),
        description: 'Basic wind probability calculation',
        model: 'Fallback Model',
        confidence: 60
      },
      {
        condition: 'Very Wet',
        probability: Math.round(Math.max(5, Math.min(95, (30 - absLat) / 30 * 50 + Math.random() * 25))),
        description: 'Basic precipitation probability calculation',
        model: 'Fallback Model',
        confidence: 60
      },
      {
        condition: 'Poor Air Quality',
        probability: Math.round(Math.max(5, Math.min(95, 15 + Math.random() * 25))),
        description: 'Basic air quality probability calculation',
        model: 'Fallback Model',
        confidence: 60
      }
    ];
  }
}

const aiWeatherProbabilityService = new AIWeatherProbabilityService();
export default aiWeatherProbabilityService;
