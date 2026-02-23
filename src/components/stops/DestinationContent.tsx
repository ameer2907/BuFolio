import { Flag, Target, Rocket, Star } from 'lucide-react';
import { ResumeData } from '../../data/resumeData';

interface DestinationContentProps {
  data: ResumeData;
  darkMode: boolean;
}

export default function DestinationContent({ data, darkMode }: DestinationContentProps) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-4 ${
          darkMode ? 'bg-gradient-to-br from-teal-900 to-cyan-900' : 'bg-gradient-to-br from-teal-400 to-cyan-400'
        }`}>
          <Flag size={48} className="text-white" />
        </div>
        <h2 className={`text-4xl font-bold mb-2 ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Journey Complete!
        </h2>
        <p className={`text-xl ${
          darkMode ? 'text-teal-400' : 'text-teal-600'
        }`}>
          Thanks for exploring my portfolio
        </p>
      </div>

      <div className={`p-8 rounded-2xl ${
        darkMode ? 'bg-gradient-to-br from-teal-900/30 to-blue-900/30' : 'bg-gradient-to-br from-teal-50 to-blue-50'
      } border-2 ${
        darkMode ? 'border-teal-700/50' : 'border-teal-200'
      }`}>
        <div className="flex items-start space-x-4 mb-4">
          <Target size={32} className={darkMode ? 'text-teal-400' : 'text-teal-600'} />
          <div>
            <h3 className={`text-2xl font-bold mb-3 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Career Objective
            </h3>
            <p className={`text-lg leading-relaxed ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              {data.careerGoal}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            icon: Rocket,
            title: 'Innovation',
            description: 'Building cutting-edge AI solutions',
            color: darkMode ? 'from-purple-900/30 to-pink-900/30' : 'from-purple-50 to-pink-50',
          },
          {
            icon: Star,
            title: 'Excellence',
            description: 'Delivering high-quality results',
            color: darkMode ? 'from-orange-900/30 to-red-900/30' : 'from-orange-50 to-red-50',
          },
          {
            icon: Target,
            title: 'Impact',
            description: 'Creating meaningful change',
            color: darkMode ? 'from-green-900/30 to-emerald-900/30' : 'from-green-50 to-emerald-50',
          },
        ].map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div
              key={index}
              className={`p-6 rounded-2xl bg-gradient-to-br ${item.color} border-2 ${
                darkMode ? 'border-gray-700' : 'border-gray-200'
              }`}
            >
              <IconComponent
                size={32}
                className={darkMode ? 'text-teal-400 mb-3' : 'text-teal-600 mb-3'}
              />
              <h4 className={`font-bold mb-2 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                {item.title}
              </h4>
              <p className={`text-sm ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className={`p-8 rounded-2xl text-center ${
        darkMode ? 'bg-gradient-to-r from-teal-900/50 to-cyan-900/50' : 'bg-gradient-to-r from-teal-100 to-cyan-100'
      }`}>
        <h3 className={`text-2xl font-bold mb-4 ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Ready to Connect?
        </h3>
        <p className={`text-lg mb-6 ${
          darkMode ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Let's discuss how I can contribute to your team's success
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${data.profile.email}`}
            className="px-8 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Send Email
          </a>
          <a
            href={`https://${data.profile.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-8 py-3 ${
              darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-white hover:bg-gray-50'
            } ${
              darkMode ? 'text-white' : 'text-gray-900'
            } rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-2 ${
              darkMode ? 'border-gray-600' : 'border-gray-200'
            }`}
          >
            View LinkedIn
          </a>
        </div>
      </div>

      <div className={`text-center py-4 ${
        darkMode ? 'text-gray-500' : 'text-gray-400'
      }`}>
        <p className="text-sm">
          Thank you for taking the time to explore my journey
        </p>
      </div>
    </div>
  );
}
