import { Target, Sparkles } from 'lucide-react';
import { ResumeData } from '../../data/resumeData';

interface SummaryContentProps {
  data: ResumeData;
  darkMode: boolean;
}

export default function SummaryContent({ data, darkMode }: SummaryContentProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className={`p-3 rounded-xl ${
          darkMode ? 'bg-green-900/50' : 'bg-green-100'
        }`}>
          <Target size={32} className={darkMode ? 'text-green-400' : 'text-green-600'} />
        </div>
        <h2 className={`text-3xl font-bold ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Professional Summary
        </h2>
      </div>

      <div className={`p-6 rounded-2xl ${
        darkMode ? 'bg-gradient-to-br from-green-900/30 to-blue-900/30' : 'bg-gradient-to-br from-green-50 to-blue-50'
      } border-2 ${
        darkMode ? 'border-green-700/50' : 'border-green-200'
      }`}>
        <div className="flex items-start space-x-3">
          <Sparkles className={darkMode ? 'text-green-400' : 'text-green-600'} size={24} />
          <p className={`text-lg leading-relaxed ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            {data.summary}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: 'Focus Area', value: 'Data Science & AI', icon: '🎯' },
          { title: 'Expertise', value: 'ML & Analytics', icon: '📊' },
          { title: 'Goal', value: 'Real-world Impact', icon: '🌟' },
        ].map((item, index) => (
          <div
            key={index}
            className={`p-4 rounded-xl ${
              darkMode ? 'bg-gray-700/50' : 'bg-white'
            } border ${
              darkMode ? 'border-gray-600' : 'border-gray-200'
            }`}
          >
            <div className="text-3xl mb-2">{item.icon}</div>
            <div className={`text-sm font-medium mb-1 ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {item.title}
            </div>
            <div className={`font-semibold ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
