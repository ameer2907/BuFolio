interface DashboardProps {
  currentStop: number;
  totalStops: number;
  stopName: string;
  darkMode: boolean;
}

export default function Dashboard({ currentStop, totalStops, stopName, darkMode }: DashboardProps) {
  const progress = ((currentStop + 1) / totalStops) * 100;

  return (
    <div className={`fixed top-4 left-4 z-40 ${
      darkMode ? 'bg-gray-800/90' : 'bg-white/90'
    } backdrop-blur-md rounded-2xl shadow-xl p-6 min-w-[280px]`}>
      <div className="space-y-4">
        <div>
          <p className={`text-sm font-medium ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Current Stop
          </p>
          <p className={`text-2xl font-bold ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            {stopName}
          </p>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <p className={`text-sm font-medium ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Journey Progress
            </p>
            <p className={`text-sm font-bold ${
              darkMode ? 'text-blue-400' : 'text-blue-600'
            }`}>
              {currentStop + 1} / {totalStops}
            </p>
          </div>
          <div className={`w-full h-3 ${
            darkMode ? 'bg-gray-700' : 'bg-gray-200'
          } rounded-full overflow-hidden`}>
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-gray-300 dark:border-gray-600">
          <div className="text-center">
            <div className={`text-xs ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Speed
            </div>
            <div className={`text-lg font-bold ${
              darkMode ? 'text-green-400' : 'text-green-600'
            }`}>
              60
            </div>
          </div>
          <div className="text-center">
            <div className={`text-xs ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Stops
            </div>
            <div className={`text-lg font-bold ${
              darkMode ? 'text-blue-400' : 'text-blue-600'
            }`}>
              {totalStops}
            </div>
          </div>
          <div className="text-center">
            <div className={`text-xs ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Status
            </div>
            <div className="text-lg">🚌</div>
          </div>
        </div>
      </div>
    </div>
  );
}
