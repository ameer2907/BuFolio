import { useState, useEffect } from 'react';
import { Bus, Moon, Sun } from 'lucide-react';
import { busStops } from '../types/bus';
import { resumeData } from '../data/resumeData';
import RouteMap from './RouteMap';
import Dashboard from './Dashboard';
import StopPanel from './StopPanel';
import BusAnimation from './BusAnimation';
import WelcomeScreen from './WelcomeScreen';

export default function BusSimulator() {
  const [currentStop, setCurrentStop] = useState(-1);
  const [isMoving, setIsMoving] = useState(false);
  const [showPanel, setShowPanel] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const startJourney = () => {
    setShowWelcome(false);
    moveToNextStop();
  };

  // NEW: Restart Journey (Home)
  const goHome = () => {
    setShowPanel(false);
    setIsMoving(false);
    setCurrentStop(-1);
    setShowWelcome(true);
  };

  const moveToNextStop = () => {
    if (currentStop < busStops.length - 1) {
      setShowPanel(false);
      setIsMoving(true);

      setTimeout(() => {
        setCurrentStop(prev => prev + 1);
        setIsMoving(false);
        setTimeout(() => setShowPanel(true), 500);
      }, 2000);
    }
  };

  const moveToPreviousStop = () => {
    if (currentStop > 0) {
      setShowPanel(false);
      setIsMoving(true);

      setTimeout(() => {
        setCurrentStop(prev => prev - 1);
        setIsMoving(false);
        setTimeout(() => setShowPanel(true), 500);
      }, 2000);
    }
  };

  const jumpToStop = (stopId: number) => {
    if (stopId !== currentStop) {
      setShowPanel(false);
      setIsMoving(true);

      setTimeout(() => {
        setCurrentStop(stopId);
        setIsMoving(false);
        setTimeout(() => setShowPanel(true), 500);
      }, 2000);
    }
  };

  if (showWelcome) {
    return <WelcomeScreen onStart={startJourney} darkMode={darkMode} />;
  }

  const currentStopData = busStops[currentStop];

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode
        ? 'bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900'
        : 'bg-gradient-to-b from-blue-50 via-white to-blue-50'
      }`}>
      <button
        onClick={() => setDarkMode(!darkMode)}
        className={`fixed top-4 right-4 z-50 p-3 rounded-full shadow-lg transition-all duration-300 ${darkMode
            ? 'bg-gray-700 hover:bg-gray-600 text-yellow-400'
            : 'bg-white hover:bg-gray-100 text-gray-800'
          }`}
      >
        {darkMode ? <Sun size={24} /> : <Moon size={24} />}
      </button>

      <div className="relative w-full h-screen overflow-hidden">
        <BusAnimation
          isMoving={isMoving}
          environment={currentStopData?.environment || 'city'}
          darkMode={darkMode}
        />

        <Dashboard
          currentStop={currentStop}
          totalStops={busStops.length}
          stopName={currentStopData?.name || 'Starting...'}
          darkMode={darkMode}
        />

        <RouteMap
          stops={busStops}
          currentStop={currentStop}
          onStopClick={jumpToStop}
          darkMode={darkMode}
        />

        {showPanel && currentStopData && (
          <StopPanel
            stop={currentStopData}
            resumeData={resumeData}
            // If last stop → Home button instead of Next
            onNext={
              currentStop < busStops.length - 1
                ? moveToNextStop
                : goHome
            }
            onPrevious={currentStop > 0 ? moveToPreviousStop : undefined}
            darkMode={darkMode}
          />
        )}

        {isMoving && (
          <div className={`fixed inset-0 flex items-center justify-center z-40 ${darkMode ? 'bg-black/50' : 'bg-white/50'
            } backdrop-blur-sm`}>
            <div className="flex flex-col items-center space-y-4">
              <Bus size={48} className="animate-bounce text-blue-500" />
              <p className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                Traveling to {busStops[currentStop + (currentStop < busStops.length - 1 ? 1 : 0)]?.name}...
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
