
import React, { useState, useRef, useEffect } from 'react';
import { Camera, RefreshCw, Sun, Sprout, ShoppingCart, Cloud, Droplet, Wind, Thermometer, MapPin, Info, Crosshair, Loader, Wand2, X } from 'lucide-react';
import { analyzeUrbanSpace, visualizePlantInSpace } from '../services/geminiService';
import { AnalysisResult, WeatherStats, Kit } from '../types';
import { HCMC_DISTRICTS, getDistrictWeather, getGPSWeather, MOCK_KITS } from '../constants';

interface ScanPlantProps {
  onViewKit: (kit: Kit) => void;
}

const ScanPlant: React.FC<ScanPlantProps> = ({ onViewKit }) => {
  // Step 1: Location & Env State
  const [locationMode, setLocationMode] = useState<'district' | 'gps'>('district');
  const [district, setDistrict] = useState<string>('District 1');
  const [gpsCoords, setGpsCoords] = useState<{lat: number, lng: number} | null>(null);
  const [weather, setWeather] = useState<WeatherStats | null>(null);
  const [locating, setLocating] = useState(false);

  // Step 2: Camera & Analysis State
  const [analyzing, setAnalyzing] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Step 3: Visualization State
  const [visualizingCrop, setVisualizingCrop] = useState<string | null>(null);
  const [imaginedImage, setImaginedImage] = useState<string | null>(null);

  // Initialize weather on load and change (only if in district mode)
  useEffect(() => {
    if (locationMode === 'district') {
      const data = getDistrictWeather(district);
      setWeather(data);
    }
  }, [district, locationMode]);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setGpsCoords({ lat: latitude, lng: longitude });
        setLocationMode('gps');
        // Get hyper-local weather
        setWeather(getGPSWeather(latitude, longitude));
        setLocating(false);
      },
      (error) => {
        console.error(error);
        alert("Unable to retrieve your location. Please check permissions.");
        setLocating(false);
      }
    );
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !weather) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      setImage(base64String);
      setAnalyzing(true);
      
      const locationString = locationMode === 'gps' && gpsCoords
        ? `Coordinates: ${gpsCoords.lat.toFixed(4)}°N, ${gpsCoords.lng.toFixed(4)}°E`
        : `${district}, Ho Chi Minh City`;
      
      try {
        const data = await analyzeUrbanSpace(base64String.split(',')[1], locationString, weather);
        setResult(data);
      } catch (err) {
        console.error(err);
        alert("Failed to analyze image. Please try again.");
      } finally {
        setAnalyzing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRetake = () => {
    setImage(null);
    setResult(null);
    setImaginedImage(null);
  };

  const handleImagine = async (cropName: string) => {
    if (!image) return;
    setVisualizingCrop(cropName);
    
    // Strip header from existing image
    const rawBase64 = image.split(',')[1];
    
    try {
      const resultImg = await visualizePlantInSpace(rawBase64, cropName);
      if (resultImg) {
        setImaginedImage(resultImg);
      } else {
        alert("Sorry, AI could not generate the visualization at this time.");
      }
    } catch (e) {
      alert("Visualization failed. Please try again.");
    } finally {
      setVisualizingCrop(null);
    }
  };

  const handleBuyKit = (cropName: string) => {
    // Basic search algorithm to find the best matching kit
    const normalize = (s: string) => s.toLowerCase();
    const target = normalize(cropName);
    
    let bestMatch: Kit | undefined = MOCK_KITS.find(k => 
      normalize(k.name).includes(target) || normalize(k.description).includes(target)
    );

    // If no direct match, try partial match or category match, otherwise default
    if (!bestMatch) {
       // Just fallback to the first starter pack if no specific match
       bestMatch = MOCK_KITS.find(k => k.category === 'Starter Pack') || MOCK_KITS[0];
    }

    if (bestMatch) {
      onViewKit(bestMatch);
    }
  };

  const getInsight = (w: WeatherStats) => {
    if (w.humidity > 80) return "High humidity is great for tropical leafy greens but watch for mold.";
    if (w.temp > 33) return "Extreme heat detected. Heat-tolerant peppers and herbs are best.";
    if (w.aqi > 100) return "Air quality is poor. Plants with broad leaves can help filter dust.";
    return "Balanced conditions. A wide variety of vegetables will thrive.";
  };

  return (
    <div className="flex flex-col h-full bg-primary-50 relative">
      {/* Visualization Modal */}
      {imaginedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in-up">
          <div className="bg-white rounded-2xl p-4 max-w-sm w-full shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-800 flex items-center">
                <Wand2 size={18} className="mr-2 text-indigo-600" />
                AI Visualization
              </h3>
              <button onClick={() => setImaginedImage(null)} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="rounded-xl overflow-hidden border border-gray-200 shadow-inner mb-4 bg-gray-100 relative min-h-[200px]">
               <img src={imaginedImage} alt="AI Visualization" className="w-full h-auto object-cover" />
               <div className="absolute bottom-2 right-2 bg-black/50 text-white text-[10px] px-2 py-1 rounded backdrop-blur-md">
                 Generated by Gemini
               </div>
            </div>
            <p className="text-xs text-center text-gray-500 mb-4 px-2">
              See how this plant fits perfectly in your space.
            </p>
            <div className="flex space-x-2">
              <button 
                onClick={() => setImaginedImage(null)}
                className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-colors"
              >
                Close
              </button>
              <button 
                onClick={() => {
                  setImaginedImage(null);
                  if (result?.recommendations) {
                     // Try to find the crop that was visualized - assuming active context or just generic fallback
                     // For now, simpler to just close. User can click Buy on the card.
                  }
                }}
                className="flex-1 py-3 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-200"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="p-6 bg-white shadow-sm sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-gray-800">My Environment</h1>
        <p className="text-sm text-gray-500">Configure location for accurate AI advice</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-24 space-y-6">
        
        {/* Step 1: Location Selector */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-2">
            <label className="flex items-center text-sm font-bold text-gray-700">
              <MapPin size={16} className="mr-2 text-primary-600" />
              Your Location
            </label>
            {locationMode === 'gps' && (
              <button 
                onClick={() => setLocationMode('district')}
                className="text-xs text-primary-600 underline font-medium"
              >
                Change to Manual
              </button>
            )}
          </div>

          <div className="flex gap-2">
            {locationMode === 'district' ? (
              <div className="relative flex-1">
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full appearance-none bg-gray-50 border border-gray-200 text-gray-700 py-3 px-4 rounded-xl leading-tight focus:outline-none focus:bg-white focus:border-primary-500 font-medium"
                >
                  {HCMC_DISTRICTS.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-600">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
            ) : (
              <div className="flex-1 bg-green-50 border border-green-200 text-green-800 py-3 px-4 rounded-xl font-mono text-sm flex items-center shadow-inner">
                 <Crosshair size={16} className="mr-2 animate-pulse" />
                 {gpsCoords ? `${gpsCoords.lat.toFixed(4)}, ${gpsCoords.lng.toFixed(4)}` : 'Locating...'}
              </div>
            )}

            {locationMode === 'district' && (
              <button
                onClick={handleGetLocation}
                disabled={locating}
                className="bg-primary-600 text-white p-3 rounded-xl shadow-md hover:bg-primary-700 active:scale-95 transition-all flex items-center justify-center min-w-[3rem]"
              >
                {locating ? <Loader size={20} className="animate-spin" /> : <Crosshair size={20} />}
              </button>
            )}
          </div>
          <p className="text-[10px] text-gray-400 mt-2 ml-1">
            {locationMode === 'district' ? 'Select your district or use GPS for precision.' : 'Using exact coordinates for hyper-local analysis.'}
          </p>
        </div>

        {/* Weather Dashboard */}
        {weather && (
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 animate-fade-in-up">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-800">Current Conditions</h3>
              <span className="text-[10px] text-gray-400">
                {locationMode === 'gps' ? 'Real-time Local Data' : `Modeled for ${district}`}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-orange-50 p-3 rounded-lg flex items-center space-x-3">
                <Thermometer className="text-orange-500" size={24} />
                <div>
                  <p className="text-xl font-bold text-gray-800">{weather.temp}°C</p>
                  <p className="text-[10px] text-gray-500 uppercase">Temp</p>
                </div>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg flex items-center space-x-3">
                <Droplet className="text-blue-500" size={24} />
                <div>
                  <p className="text-xl font-bold text-gray-800">{weather.humidity}%</p>
                  <p className="text-[10px] text-gray-500 uppercase">Humidity</p>
                </div>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg flex items-center space-x-3">
                <Sun className="text-purple-500" size={24} />
                <div>
                  <p className="text-base font-bold text-gray-800">{weather.uvIndex}</p>
                  <p className="text-[10px] text-gray-500 uppercase">UV Index</p>
                </div>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg flex items-center space-x-3">
                <Wind className="text-gray-500" size={24} />
                <div>
                  <p className="text-base font-bold text-gray-800">{weather.aqi}</p>
                  <p className="text-[10px] text-gray-500 uppercase">AQI (PM2.5)</p>
                </div>
              </div>
            </div>
            
            {/* AI Insight Box - Fixed Colors for Contrast */}
            <div className="bg-primary-100 rounded-lg p-3 flex items-start space-x-2 border border-primary-200">
              <Info size={16} className="text-primary-700 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-gray-800 leading-relaxed font-medium">
                <span className="font-bold text-primary-800">AI Insight:</span> {getInsight(weather)}
              </p>
            </div>
          </div>
        )}

        {/* Step 2: Camera Interface */}
        {!image ? (
          <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-primary-300 rounded-2xl bg-white">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
              <Camera size={32} className="text-primary-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-1">Scan Your Space</h3>
            <p className="text-gray-400 text-center text-sm max-w-xs mb-6">
              Combine weather data with a photo of your balcony to find the perfect crops.
            </p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-6 py-3 bg-primary-600 text-white rounded-xl font-semibold shadow-lg hover:bg-primary-700 transition-all active:scale-95 flex items-center"
            >
              <Camera size={18} className="mr-2" />
              Open Camera
            </button>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              ref={fileInputRef}
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
        ) : (
          <div className="space-y-6">
            <div className="relative rounded-2xl overflow-hidden shadow-lg h-64 bg-black">
              <img src={image} alt="Analysis Target" className="w-full h-full object-cover opacity-80" />
              {analyzing && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mb-4"></div>
                  <p className="text-white font-medium animate-pulse text-center px-4">
                    Analyzing micro-climate...<br/>
                    <span className="text-sm opacity-80 font-normal">Based on {locationMode === 'gps' ? 'exact coordinates' : district}</span>
                  </p>
                </div>
              )}
              {!analyzing && (
                <button 
                  onClick={handleRetake}
                  className="absolute top-4 right-4 bg-white/20 backdrop-blur p-2 rounded-full text-white hover:bg-white/30"
                >
                  <RefreshCw size={20} />
                </button>
              )}
            </div>

            {result && !analyzing && (
              <div className="space-y-6 animate-fade-in-up">
                {/* Result Summary */}
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
                      <Sun size={24} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-bold">Exposure</p>
                      <p className="font-semibold text-gray-800 text-sm">{result.sunlight}</p>
                    </div>
                  </div>
                  <div className="h-8 w-px bg-gray-200"></div>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-green-100 rounded-lg text-green-600">
                      <Sprout size={24} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-bold">Space</p>
                      <p className="font-semibold text-gray-800 text-sm">{result.spaceType}</p>
                    </div>
                  </div>
                </div>

                {/* Recommendations List */}
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Best Matches</h3>
                  <div className="space-y-4">
                    {result.recommendations.map((crop, idx) => (
                      <div key={idx} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-col">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="text-lg font-bold text-gray-900">{crop.name}</h4>
                            <div className="flex space-x-2 mt-1">
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary-100 text-primary-700 border border-primary-200">
                                {crop.difficulty}
                              </span>
                              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 border border-gray-200">
                                {crop.harvestTime}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                             <div className="text-2xl font-bold text-primary-600">
                               {crop.confidence}%
                             </div>
                             <div className="text-[10px] text-gray-400">Suitability</div>
                          </div>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-4 bg-gray-50 p-2 rounded-lg italic border-l-2 border-primary-300">
                          "{crop.reason}"
                        </p>
                        
                        <div className="mt-auto pt-3 border-t border-gray-100 grid grid-cols-[1fr_auto_auto] gap-2 items-center">
                          <div className="flex flex-col">
                            <span className="text-[10px] text-gray-400 uppercase font-bold">Starter Kit</span>
                            <span className="font-bold text-gray-800 text-lg">
                              {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(crop.kitPrice)}
                            </span>
                          </div>
                          
                          <button 
                            onClick={() => handleImagine(crop.name)}
                            disabled={!!visualizingCrop}
                            className="bg-indigo-50 text-indigo-600 px-4 py-2.5 rounded-xl text-sm font-bold flex items-center hover:bg-indigo-100 transition-colors border border-indigo-100"
                          >
                            {visualizingCrop === crop.name ? (
                              <Loader size={16} className="animate-spin" />
                            ) : (
                              <>
                                <Wand2 size={16} className="mr-2" />
                                Imagine
                              </>
                            )}
                          </button>

                          <button 
                            onClick={() => handleBuyKit(crop.name)}
                            className="bg-gray-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center hover:bg-gray-800 shadow-md"
                          >
                            <ShoppingCart size={16} className="mr-2" /> Buy
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ScanPlant;
