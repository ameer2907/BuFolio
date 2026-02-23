import { Bus } from 'lucide-react';

interface BusAnimationProps {
  isMoving: boolean;
  environment: 'city' | 'campus' | 'office' | 'tech';
  darkMode: boolean;
}

export default function BusAnimation({ isMoving, environment, darkMode }: BusAnimationProps) {
  const getEnvironmentColors = () => {
    if (darkMode) {
      switch (environment) {
        case 'city':
          return 'from-gray-800 via-gray-700 to-gray-800';
        case 'campus':
          return 'from-green-900 via-gray-800 to-green-900';
        case 'office':
          return 'from-blue-900 via-gray-800 to-blue-900';
        case 'tech':
          return 'from-purple-900 via-gray-800 to-purple-900';
      }
    } else {
      switch (environment) {
        case 'city':
          return 'from-blue-400 via-blue-300 to-blue-400';
        case 'campus':
          return 'from-green-400 via-green-300 to-green-400';
        case 'office':
          return 'from-gray-400 via-gray-300 to-gray-400';
        case 'tech':
          return 'from-purple-400 via-purple-300 to-purple-400';
      }
    }
  };

  const getSceneryElements = () => {
    const elements = [];
    for (let i = 0; i < 8; i++) {
      const leftPosition = i * 15;
      elements.push(
        <div
          key={`scenery-${i}`}
          className={`absolute bottom-24 ${isMoving ? 'animate-slide-scenery' : ''}`}
          style={{
            left: `${leftPosition}%`,
            animationDelay: `${i * 0.1}s`,
          }}
        >
          {environment === 'city' && (
            <div className={`w-16 h-32 ${
              darkMode ? 'bg-gray-700' : 'bg-gray-600'
            } opacity-30`}>
              <div className={`w-full h-2 ${
                darkMode ? 'bg-yellow-600' : 'bg-yellow-400'
              } mt-4`} />
              <div className={`w-full h-2 ${
                darkMode ? 'bg-yellow-600' : 'bg-yellow-400'
              } mt-4`} />
            </div>
          )}
          {environment === 'campus' && (
            <div className={`w-12 h-24 rounded-full ${
              darkMode ? 'bg-green-700' : 'bg-green-600'
            } opacity-40`} />
          )}
          {environment === 'office' && (
            <div className={`w-20 h-40 ${
              darkMode ? 'bg-blue-700' : 'bg-blue-600'
            } opacity-30`}>
              <div className="grid grid-cols-3 gap-1 p-2">
                {[...Array(9)].map((_, idx) => (
                  <div
                    key={idx}
                    className={`w-2 h-2 ${
                      darkMode ? 'bg-yellow-500' : 'bg-yellow-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
          {environment === 'tech' && (
            <div className={`w-8 h-8 ${
              darkMode ? 'bg-purple-600' : 'bg-purple-500'
            } rounded-lg opacity-40 transform rotate-45`} />
          )}
        </div>
      );
    }
    return elements;
  };

  return (
    <div className={`absolute inset-0 bg-gradient-to-b ${getEnvironmentColors()} transition-all duration-1000`}>
      <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden">
        {getSceneryElements()}
      </div>

      <div className={`absolute bottom-8 left-0 right-0 h-16 ${
        darkMode ? 'bg-gray-800' : 'bg-gray-700'
      }`}>
        <div className={`absolute inset-0 ${isMoving ? 'animate-road-lines' : ''}`}>
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute top-1/2 w-16 h-1 bg-white"
              style={{
                left: `${i * 10}%`,
                transform: 'translateY(-50%)',
              }}
            />
          ))}
        </div>
      </div>

      <div className={`fixed bottom-16 ${
        isMoving ? 'left-1/2 -translate-x-1/2 animate-bus-drive' : 'left-20'
      } transition-all duration-1000 z-30`}>
        <div className="relative">
          <div className={`p-6 rounded-2xl shadow-2xl ${
            darkMode
              ? 'bg-gradient-to-br from-orange-600 to-red-600'
              : 'bg-gradient-to-br from-yellow-400 to-orange-500'
          }`}>
            <Bus size={64} className="text-white" />
          </div>
          {isMoving && (
            <>
              <div className="absolute -bottom-2 left-2 w-3 h-3 bg-gray-900 rounded-full animate-spin-wheel" />
              <div className="absolute -bottom-2 right-2 w-3 h-3 bg-gray-900 rounded-full animate-spin-wheel" />
            </>
          )}
        </div>
      </div>

      <style>{`
        @keyframes slide-scenery {
          from { transform: translateX(0); }
          to { transform: translateX(-200vw); }
        }
        @keyframes road-lines {
          from { transform: translateX(0); }
          to { transform: translateX(-100px); }
        }
        @keyframes bus-drive {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          25% { transform: translateX(-50%) translateY(-5px); }
          75% { transform: translateX(-50%) translateY(5px); }
        }
        @keyframes spin-wheel {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-slide-scenery {
          animation: slide-scenery 3s linear infinite;
        }
        .animate-road-lines {
          animation: road-lines 1s linear infinite;
        }
        .animate-bus-drive {
          animation: bus-drive 0.5s ease-in-out infinite;
        }
        .animate-spin-wheel {
          animation: spin-wheel 0.3s linear infinite;
        }
      `}</style>
    </div>
  );
}
