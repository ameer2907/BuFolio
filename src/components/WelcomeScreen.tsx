import { Bus, Play } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
  darkMode: boolean;
}

export default function WelcomeScreen({ onStart, darkMode }: WelcomeScreenProps) {
  return (
    <div className={`min-h-screen flex items-center justify-center ${
      darkMode
        ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900'
        : 'bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600'
    }`}>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`absolute rounded-full ${
                darkMode ? 'bg-white/5' : 'bg-white/20'
              }`}
              style={{
                width: Math.random() * 100 + 50 + 'px',
                height: Math.random() * 100 + 50 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                animation: `float ${Math.random() * 10 + 10}s ease-in-out infinite`,
                animationDelay: Math.random() * 5 + 's',
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <Bus size={120} className="text-white animate-bounce" />
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full animate-pulse" />
          </div>
        </div>

        <h1 className="text-6xl md:text-7xl font-bold text-white mb-4 animate-fade-in">
          Career Journey
        </h1>
        <p className="text-2xl md:text-3xl text-white/90 mb-2">
          K. AMEER MALIK BAHAD
        </p>
        <p className="text-xl text-white/80 mb-8">
          Aspiring Data Scientist & AI Engineer
        </p>

        <div className={`${
          darkMode ? 'bg-gray-800/50' : 'bg-white/20'
        } backdrop-blur-md rounded-2xl p-8 mb-8`}>
          <p className="text-lg text-white/90 mb-6 leading-relaxed">
            Welcome aboard! Get ready for an interactive journey through my professional portfolio.
            Each stop represents a different aspect of my career, skills, and achievements.
          </p>
        </div>

        <button
          onClick={onStart}
          className="group relative px-12 py-5 bg-white text-blue-600 rounded-full font-bold text-xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-3 mx-auto"
        >
          <Play size={28} className="group-hover:translate-x-1 transition-transform" />
          <span>Start Journey</span>
        </button>

        <p className="text-white/60 mt-8 text-sm">
          Click anywhere or press Start to begin
        </p>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -30px) rotate(120deg); }
          66% { transform: translate(-20px, 20px) rotate(240deg); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
}
