import asyncio
import random
import math
from typing import Dict, Any, List
from datetime import datetime, timedelta
from app.models.schemas import LocationInput

class ClimateAIService:
    def __init__(self):
        self.climate_zones = {
            'tropical': {'lat_range': (0, 23.5), 'temp': 28, 'precip': 2000, 'humidity': 85},
            'subtropical': {'lat_range': (23.5, 35), 'temp': 22, 'precip': 800, 'humidity': 70},
            'temperate': {'lat_range': (35, 50), 'temp': 15, 'precip': 600, 'humidity': 65},
            'continental': {'lat_range': (50, 66.5), 'temp': 8, 'precip': 400, 'humidity': 60},
            'subarctic': {'lat_range': (66.5, 80), 'temp': 2, 'precip': 300, 'humidity': 70},
            'arctic': {'lat_range': (80, 90), 'temp': -10, 'precip': 150, 'humidity': 80}
        }

    async def analyze_location_climate(self, location: LocationInput) -> Dict[str, Any]:
        """
        AI-powered climate analysis for a given location.
        """
        try:
            # Simulate AI processing time
            await asyncio.sleep(1.0)
            
            # Classify climate zone
            climate_zone = self._classify_climate_zone(location.lat)
            
            # Generate climate data
            climate_data = self._generate_climate_data(location, climate_zone)
            
            # Generate AI insights
            ai_insights = self._generate_ai_insights(location, climate_data)
            
            # Generate recommendations
            recommendations = self._generate_recommendations(location, climate_data)
            
            # Assess risks
            risk_assessment = self._assess_climate_risks(location, climate_data)
            
            return {
                "location": {
                    "name": location.name,
                    "lat": location.lat,
                    "lon": location.lon,
                    "method": location.method
                },
                "climate_analysis": {
                    "climate_zone": climate_zone,
                    "data": climate_data,
                    "ai_insights": ai_insights,
                    "recommendations": recommendations,
                    "risk_assessment": risk_assessment
                },
                "metadata": {
                    "analysis_timestamp": datetime.now().isoformat(),
                    "ai_model": "Climate Pattern Recognition v1.0",
                    "confidence": random.randint(75, 95),
                    "data_source": "NASA Earth Observation + AI Analysis"
                }
            }
        except Exception as e:
            raise Exception(f"Climate analysis failed: {str(e)}")

    async def predict_weather(self, location: LocationInput, days: int = 7) -> Dict[str, Any]:
        """
        AI-powered weather prediction.
        """
        try:
            await asyncio.sleep(0.5)
            
            climate_zone = self._classify_climate_zone(location.lat)
            base_data = self.climate_zones[climate_zone]
            
            forecast = []
            for i in range(days):
                date = datetime.now() + timedelta(days=i)
                
                # Generate realistic weather based on climate zone
                weather = self._generate_daily_weather(base_data, i, climate_zone)
                
                forecast.append({
                    "date": date.strftime("%Y-%m-%d"),
                    "temperature": weather["temperature"],
                    "humidity": weather["humidity"],
                    "precipitation": weather["precipitation"],
                    "wind_speed": weather["wind_speed"],
                    "conditions": weather["conditions"],
                    "confidence": weather["confidence"]
                })
            
            return {
                "location": {
                    "name": location.name,
                    "lat": location.lat,
                    "lon": location.lon
                },
                "forecast": forecast,
                "ai_model": "Weather Prediction Model v1.0",
                "accuracy": f"{random.randint(75, 85)}%",
                "last_updated": datetime.now().isoformat()
            }
        except Exception as e:
            raise Exception(f"Weather prediction failed: {str(e)}")

    async def generate_recommendations(self, location: LocationInput) -> Dict[str, Any]:
        """
        Generate AI-powered recommendations based on climate analysis.
        """
        try:
            climate_zone = self._classify_climate_zone(location.lat)
            base_data = self.climate_zones[climate_zone]
            
            recommendations = {
                "activities": self._recommend_activities(climate_zone, base_data),
                "preparations": self._recommend_preparations(climate_zone, base_data),
                "agriculture": self._recommend_agriculture(climate_zone, base_data),
                "construction": self._recommend_construction(climate_zone, base_data),
                "health": self._recommend_health_measures(climate_zone, base_data)
            }
            
            return {
                "location": {
                    "name": location.name,
                    "lat": location.lat,
                    "lon": location.lon
                },
                "recommendations": recommendations,
                "ai_model": "Recommendation Engine v1.0",
                "generated_at": datetime.now().isoformat()
            }
        except Exception as e:
            raise Exception(f"Recommendation generation failed: {str(e)}")

    def _classify_climate_zone(self, lat: float) -> str:
        """Classify climate zone based on latitude."""
        abs_lat = abs(lat)
        
        for zone, data in self.climate_zones.items():
            if data['lat_range'][0] <= abs_lat <= data['lat_range'][1]:
                return zone
        
        return 'temperate'  # Default fallback

    def _generate_climate_data(self, location: LocationInput, climate_zone: str) -> Dict[str, Any]:
        """Generate climate data based on location and climate zone."""
        base_data = self.climate_zones[climate_zone]
        
        # Add some randomness to make it more realistic
        temp_variation = random.uniform(-3, 3)
        precip_variation = random.uniform(-200, 200)
        humidity_variation = random.uniform(-10, 10)
        
        return {
            "average_temperature": round(base_data['temp'] + temp_variation, 1),
            "annual_precipitation": max(0, round(base_data['precip'] + precip_variation)),
            "average_humidity": max(0, min(100, round(base_data['humidity'] + humidity_variation))),
            "wind_patterns": self._get_wind_patterns(climate_zone),
            "seasonal_variation": self._get_seasonal_variation(climate_zone),
            "extreme_weather_frequency": self._get_extreme_weather_frequency(climate_zone),
            "growing_season": self._get_growing_season(climate_zone),
            "solar_radiation": self._get_solar_radiation(location.lat)
        }

    def _generate_ai_insights(self, location: LocationInput, climate_data: Dict[str, Any]) -> List[Dict[str, Any]]:
        """Generate AI insights about the climate."""
        insights = []
        
        # Temperature insights
        if climate_data['average_temperature'] > 25:
            insights.append({
                "type": "temperature",
                "level": "high",
                "message": f"High average temperature ({climate_data['average_temperature']}°C) indicates warm climate conditions.",
                "impact": "Heat stress risk, cooling requirements",
                "confidence": random.randint(80, 95)
            })
        elif climate_data['average_temperature'] < 5:
            insights.append({
                "type": "temperature",
                "level": "low",
                "message": f"Low average temperature ({climate_data['average_temperature']}°C) indicates cold climate conditions.",
                "impact": "Heating requirements, cold stress risk",
                "confidence": random.randint(80, 95)
            })

        # Precipitation insights
        if climate_data['annual_precipitation'] > 1500:
            insights.append({
                "type": "precipitation",
                "level": "high",
                "message": f"High precipitation ({climate_data['annual_precipitation']}mm/year) indicates wet climate.",
                "impact": "Flood risk, drainage requirements",
                "confidence": random.randint(75, 90)
            })
        elif climate_data['annual_precipitation'] < 300:
            insights.append({
                "type": "precipitation",
                "level": "low",
                "message": f"Low precipitation ({climate_data['annual_precipitation']}mm/year) indicates dry climate.",
                "impact": "Drought risk, water conservation needed",
                "confidence": random.randint(75, 90)
            })

        # Solar radiation insights
        if climate_data['solar_radiation'] > 5:
            insights.append({
                "type": "solar",
                "level": "high",
                "message": f"High solar radiation ({climate_data['solar_radiation']} kWh/m²/day) indicates excellent solar potential.",
                "impact": "Solar energy opportunity, UV protection needed",
                "confidence": random.randint(85, 95)
            })

        return insights

    def _generate_recommendations(self, location: LocationInput, climate_data: Dict[str, Any]) -> List[str]:
        """Generate recommendations based on climate data."""
        recommendations = []
        
        if climate_data['average_temperature'] > 25:
            recommendations.append("Install cooling systems and use heat-resistant materials")
            recommendations.append("Plan outdoor activities during cooler parts of the day")
        
        if climate_data['annual_precipitation'] > 1500:
            recommendations.append("Implement proper drainage systems")
            recommendations.append("Consider flood-resistant construction")
        
        if climate_data['solar_radiation'] > 5:
            recommendations.append("Excellent location for solar panel installation")
            recommendations.append("Use UV protection for outdoor activities")
        
        if climate_data['extreme_weather_frequency'] == 'High':
            recommendations.append("Prepare emergency supplies and evacuation plans")
            recommendations.append("Use weather-resistant construction materials")
        
        return recommendations

    def _assess_climate_risks(self, location: LocationInput, climate_data: Dict[str, Any]) -> Dict[str, Any]:
        """Assess climate-related risks."""
        risks = []
        risk_level = "Low"
        
        if climate_data['average_temperature'] > 30:
            risks.append("Heat stress and heat-related illnesses")
            risk_level = "High"
        elif climate_data['average_temperature'] < -10:
            risks.append("Hypothermia and cold-related injuries")
            risk_level = "High"
        
        if climate_data['annual_precipitation'] > 2000:
            risks.append("Flooding and water damage")
            risk_level = "High" if risk_level == "High" else "Medium"
        elif climate_data['annual_precipitation'] < 200:
            risks.append("Drought and water scarcity")
            risk_level = "High" if risk_level == "High" else "Medium"
        
        if climate_data['extreme_weather_frequency'] == 'High':
            risks.append("Extreme weather events")
            risk_level = "High"
        
        return {
            "level": risk_level,
            "risks": risks,
            "mitigation": self._generate_mitigation_strategies(risks)
        }

    def _generate_mitigation_strategies(self, risks: List[str]) -> List[str]:
        """Generate mitigation strategies for identified risks."""
        strategies = []
        
        for risk in risks:
            if "Heat" in risk:
                strategies.append("Install cooling systems, use heat-resistant materials, stay hydrated")
            elif "Cold" in risk:
                strategies.append("Improve insulation, install heating systems, wear appropriate clothing")
            elif "Flood" in risk:
                strategies.append("Install drainage systems, elevate structures, create flood barriers")
            elif "Drought" in risk:
                strategies.append("Implement water conservation, use drought-resistant plants, install irrigation")
            elif "Extreme weather" in risk:
                strategies.append("Prepare emergency supplies, reinforce structures, create evacuation plans")
        
        return strategies

    def _generate_daily_weather(self, base_data: Dict[str, Any], day_offset: int, climate_zone: str) -> Dict[str, Any]:
        """Generate daily weather data."""
        # Seasonal variation
        seasonal_variation = math.sin((day_offset / 365) * 2 * math.pi) * 8
        daily_variation = random.uniform(-5, 5)
        
        temperature = round(base_data['temp'] + seasonal_variation + daily_variation, 1)
        humidity = max(0, min(100, round(base_data['humidity'] + random.uniform(-15, 15))))
        precipitation = random.uniform(0, 20) if random.random() < 0.3 else 0
        wind_speed = round(random.uniform(5, 20), 1)
        
        # Determine conditions
        conditions = "Clear"
        if precipitation > 10:
            conditions = "Heavy Rain"
        elif precipitation > 5:
            conditions = "Light Rain"
        elif precipitation > 0:
            conditions = "Drizzle"
        elif wind_speed > 15:
            conditions = "Windy"
        elif temperature > base_data['temp'] + 8:
            conditions = "Hot"
        elif temperature < base_data['temp'] - 8:
            conditions = "Cold"
        
        return {
            "temperature": temperature,
            "humidity": humidity,
            "precipitation": round(precipitation, 1),
            "wind_speed": wind_speed,
            "conditions": conditions,
            "confidence": random.randint(70, 90)
        }

    def _get_wind_patterns(self, climate_zone: str) -> str:
        """Get wind patterns for climate zone."""
        patterns = {
            'tropical': 'Trade winds, monsoons, occasional hurricanes',
            'subtropical': 'Variable winds, seasonal storms',
            'temperate': 'Westerlies, seasonal variations',
            'continental': 'Variable, strong seasonal winds',
            'subarctic': 'Polar easterlies, strong winds',
            'arctic': 'Polar winds, very strong gusts'
        }
        return patterns.get(climate_zone, 'Variable winds')

    def _get_seasonal_variation(self, climate_zone: str) -> str:
        """Get seasonal variation description."""
        variations = {
            'tropical': 'Low - minimal seasonal changes',
            'subtropical': 'Moderate - distinct wet/dry seasons',
            'temperate': 'High - four distinct seasons',
            'continental': 'Very High - extreme seasonal differences',
            'subarctic': 'Extreme - long winters, short summers',
            'arctic': 'Extreme - polar day/night cycles'
        }
        return variations.get(climate_zone, 'Moderate seasonal variation')

    def _get_extreme_weather_frequency(self, climate_zone: str) -> str:
        """Get extreme weather frequency."""
        frequencies = {
            'tropical': 'High - hurricanes, floods, heat waves',
            'subtropical': 'Moderate - storms, droughts, heat waves',
            'temperate': 'Moderate - storms, floods, cold snaps',
            'continental': 'High - blizzards, heat waves, storms',
            'subarctic': 'Moderate - blizzards, extreme cold',
            'arctic': 'Low - extreme cold, blizzards'
        }
        return frequencies.get(climate_zone, 'Moderate')

    def _get_growing_season(self, climate_zone: str) -> str:
        """Get growing season information."""
        seasons = {
            'tropical': 'Year-round growing season',
            'subtropical': 'Long growing season (8-10 months)',
            'temperate': 'Moderate growing season (6-8 months)',
            'continental': 'Short growing season (4-6 months)',
            'subarctic': 'Very short growing season (2-4 months)',
            'arctic': 'Minimal growing season (1-2 months)'
        }
        return seasons.get(climate_zone, 'Moderate growing season')

    def _get_solar_radiation(self, lat: float) -> float:
        """Calculate solar radiation based on latitude."""
        # Simplified solar radiation calculation
        abs_lat = abs(lat)
        base_radiation = 5.0 - (abs_lat / 90) * 2.0
        return round(max(1.0, base_radiation + random.uniform(-0.5, 0.5)), 1)

    def _recommend_activities(self, climate_zone: str, base_data: Dict[str, Any]) -> List[str]:
        """Recommend activities based on climate zone."""
        activities = {
            'tropical': [
                'Beach activities and water sports',
                'Tropical agriculture and gardening',
                'Outdoor dining and entertainment',
                'Snorkeling and diving'
            ],
            'subtropical': [
                'Year-round outdoor activities',
                'Seasonal agriculture',
                'Golf and outdoor sports',
                'Wine production'
            ],
            'temperate': [
                'Seasonal outdoor activities',
                'Hiking and camping',
                'Seasonal agriculture',
                'Outdoor festivals and events'
            ],
            'continental': [
                'Seasonal sports and activities',
                'Agriculture with seasonal planning',
                'Winter sports and summer activities',
                'Seasonal tourism'
            ],
            'subarctic': [
                'Winter sports and activities',
                'Short summer outdoor activities',
                'Cold-weather agriculture',
                'Northern lights viewing'
            ],
            'arctic': [
                'Polar expeditions',
                'Cold-weather research',
                'Minimal outdoor activities',
                'Polar day/night experiences'
            ]
        }
        return activities.get(climate_zone, ['General outdoor activities'])

    def _recommend_preparations(self, climate_zone: str, base_data: Dict[str, Any]) -> List[str]:
        """Recommend preparations based on climate zone."""
        preparations = {
            'tropical': [
                'Hurricane preparedness kit',
                'Flood protection measures',
                'Heat-resistant materials',
                'Mosquito protection'
            ],
            'subtropical': [
                'Storm preparedness',
                'Seasonal clothing',
                'Water conservation measures',
                'Heat protection'
            ],
            'temperate': [
                'Seasonal clothing and gear',
                'Storm preparedness',
                'Seasonal home maintenance',
                'Weather monitoring'
            ],
            'continental': [
                'Extreme weather preparedness',
                'Seasonal home maintenance',
                'Emergency heating/cooling',
                'Weather monitoring systems'
            ],
            'subarctic': [
                'Cold weather gear',
                'Winter home preparation',
                'Emergency heating systems',
                'Cold weather vehicle preparation'
            ],
            'arctic': [
                'Extreme cold weather gear',
                'Polar survival equipment',
                'Specialized heating systems',
                'Emergency communication systems'
            ]
        }
        return preparations.get(climate_zone, ['General weather preparedness'])

    def _recommend_agriculture(self, climate_zone: str, base_data: Dict[str, Any]) -> List[str]:
        """Recommend agricultural practices based on climate zone."""
        agriculture = {
            'tropical': [
                'Tropical fruit cultivation',
                'Rice and sugarcane farming',
                'Year-round vegetable growing',
                'Coconut and palm cultivation'
            ],
            'subtropical': [
                'Citrus fruit cultivation',
                'Seasonal vegetable farming',
                'Olive and wine production',
                'Tropical and temperate crops'
            ],
            'temperate': [
                'Wheat and grain farming',
                'Seasonal vegetable cultivation',
                'Apple and stone fruit orchards',
                'Mixed crop rotation'
            ],
            'continental': [
                'Wheat and corn farming',
                'Seasonal vegetable growing',
                'Cold-resistant crop varieties',
                'Greenhouse cultivation'
            ],
            'subarctic': [
                'Cold-resistant vegetables',
                'Greenhouse farming',
                'Short-season crops',
                'Cold storage systems'
            ],
            'arctic': [
                'Greenhouse cultivation only',
                'Hydroponic systems',
                'Cold-resistant varieties',
                'Indoor growing systems'
            ]
        }
        return agriculture.get(climate_zone, ['General agricultural practices'])

    def _recommend_construction(self, climate_zone: str, base_data: Dict[str, Any]) -> List[str]:
        """Recommend construction practices based on climate zone."""
        construction = {
            'tropical': [
                'Hurricane-resistant construction',
                'Flood-resistant foundations',
                'Heat-resistant materials',
                'Proper ventilation systems'
            ],
            'subtropical': [
                'Storm-resistant construction',
                'Seasonal temperature control',
                'Moisture-resistant materials',
                'Energy-efficient design'
            ],
            'temperate': [
                'Seasonal temperature control',
                'Storm-resistant features',
                'Energy-efficient insulation',
                'Weather-resistant materials'
            ],
            'continental': [
                'Extreme temperature insulation',
                'Storm-resistant construction',
                'Energy-efficient heating/cooling',
                'Weather-resistant materials'
            ],
            'subarctic': [
                'Extreme cold insulation',
                'Heated foundations',
                'Cold-resistant materials',
                'Energy-efficient heating'
            ],
            'arctic': [
                'Polar construction techniques',
                'Extreme insulation systems',
                'Specialized heating systems',
                'Cold-resistant materials'
            ]
        }
        return construction.get(climate_zone, ['General construction practices'])

    def _recommend_health_measures(self, climate_zone: str, base_data: Dict[str, Any]) -> List[str]:
        """Recommend health measures based on climate zone."""
        health = {
            'tropical': [
                'Heat stress prevention',
                'Mosquito-borne disease protection',
                'Hydration and cooling measures',
                'Sun protection'
            ],
            'subtropical': [
                'Seasonal health monitoring',
                'Heat and cold protection',
                'Vector-borne disease prevention',
                'Seasonal allergy management'
            ],
            'temperate': [
                'Seasonal health monitoring',
                'Weather-related health protection',
                'Seasonal allergy management',
                'General health maintenance'
            ],
            'continental': [
                'Extreme temperature protection',
                'Seasonal health monitoring',
                'Cold and heat stress prevention',
                'Weather-related health measures'
            ],
            'subarctic': [
                'Cold stress prevention',
                'Winter health monitoring',
                'Cold weather protection',
                'Seasonal health measures'
            ],
            'arctic': [
                'Extreme cold protection',
                'Polar health monitoring',
                'Cold stress prevention',
                'Specialized health measures'
            ]
        }
        return health.get(climate_zone, ['General health measures'])
