import { BusStop } from '../types/bus';
import * as Icons from 'lucide-react';

interface RouteMapProps {
  stops: BusStop[];
  currentStop: number;
  onStopClick: (stopId: number) => void;
  darkMode: boolean;
}

export default function RouteMap({ stops, currentStop, onStopClick, darkMode }: RouteMapProps) {
  return (
    <div className={`fixed right-4 top-1/2 -translate-y-1/2 z-40 ${
      darkMode ? 'bg-gray-800/90' : 'bg-white/90'
    } backdrop-blur-md rounded-2xl shadow-xl p-4 max-h-[80vh] overflow-y-auto`}>
      <h3 className={`text-sm font-bold mb-4 ${
        darkMode ? 'text-gray-300' : 'text-gray-700'
      }`}>
        Route Map
      </h3>

      <div className="relative">
        <div className={`absolute left-6 top-0 bottom-0 w-1 ${
          darkMode ? 'bg-gray-700' : 'bg-gray-200'
        }`}>
          <div
            className="absolute top-0 left-0 w-full bg-gradient-to-b from-blue-500 to-purple-500 transition-all duration-500"
            style={{ height: `${(currentStop / (stops.length - 1)) * 100}%` }}
          />
        </div>

        <div className="space-y-6">
          {stops.map((stop, index) => {
            const IconComponent = Icons[stop.icon as keyof typeof Icons] as any;
            const isPassed = index < currentStop;
            const isCurrent = index === currentStop;
            const isFuture = index > currentStop;

            return (
              <button
                key={stop.id}
                onClick={() => onStopClick(index)}
                disabled={isFuture}
                className={`relative flex items-center space-x-3 w-full text-left transition-all duration-300 ${
                  isFuture ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:scale-105'
                }`}
              >
                <div
                  className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isCurrent
                      ? 'ring-4 ring-offset-2 scale-110 shadow-lg'
                      : isPassed
                      ? 'shadow-md'
                      : ''
                  }`}
                  style={{
                    backgroundColor: isCurrent || isPassed ? stop.color : darkMode ? '#374151' : '#E5E7EB',
                    ringColor: isCurrent ? stop.color + '40' : 'transparent',
                  }}
                >
                  {IconComponent && (
                    <IconComponent
                      size={20}
                      className={isCurrent || isPassed ? 'text-white' : darkMode ? 'text-gray-500' : 'text-gray-400'}
                    />
                  )}
                  {isCurrent && (
                    <div
                      className="absolute inset-0 rounded-full animate-ping opacity-75"
                      style={{ backgroundColor: stop.color }}
                    />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold truncate ${
                    isCurrent
                      ? darkMode ? 'text-white' : 'text-gray-900'
                      : isPassed
                      ? darkMode ? 'text-gray-300' : 'text-gray-700'
                      : darkMode ? 'text-gray-500' : 'text-gray-400'
                  }`}>
                    {stop.name}
                  </p>
                  <p className={`text-xs ${
                    darkMode ? 'text-gray-500' : 'text-gray-400'
                  }`}>
                    Stop {index + 1}
                  </p>
                </div>

                {isPassed && !isCurrent && (
                  <div className="text-green-500">
                    <Icons.Check size={16} />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
