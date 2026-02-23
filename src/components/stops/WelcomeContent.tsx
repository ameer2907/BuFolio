import { User, MapPin } from 'lucide-react';
import { ResumeData } from '../../data/resumeData';

interface WelcomeContentProps {
  data: ResumeData;
  darkMode: boolean;
}

export default function WelcomeContent({ data, darkMode }: WelcomeContentProps) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-4 ${
          darkMode ? 'bg-blue-900/50' : 'bg-blue-100'
        }`}>
          <User size={48} className={darkMode ? 'text-blue-400' : 'text-blue-600'} />
        </div>
        <h2 className={`text-4xl font-bold mb-2 ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          {data.profile.name}
        </h2>
        <p className={`text-xl mb-4 ${
          darkMode ? 'text-blue-400' : 'text-blue-600'
        }`}>
          {data.profile.title}
        </p>
        <div className={`flex items-center justify-center space-x-2 ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          <MapPin size={16} />
          <span>{data.profile.location}</span>
        </div>
      </div>

      <div className={`p-6 rounded-2xl ${
        darkMode ? 'bg-gray-700/50' : 'bg-blue-50'
      }`}>
        <p className={`text-center text-lg leading-relaxed ${
          darkMode ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Welcome to my interactive portfolio journey! Explore each stop to discover my skills,
          experience, projects, and achievements in an engaging way.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Education', value: 'B.Tech CSE', icon: '🎓' },
          { label: 'Experience', value: '1+ Project', icon: '💼' },
          { label: 'Projects', value: '4+ Done', icon: '🚀' },
          { label: 'Skills', value: '15+ Tech', icon: '⚡' },
        ].map((stat, index) => (
          <div
            key={index}
            className={`p-4 rounded-xl text-center ${
              darkMode ? 'bg-gray-700/50' : 'bg-gray-50'
            }`}
          >
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className={`text-2xl font-bold mb-1 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {stat.value}
            </div>
            <div className={`text-sm ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
