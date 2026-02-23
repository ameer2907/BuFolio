import { Award, CheckCircle } from 'lucide-react';
import { ResumeData } from '../../data/resumeData';

interface CertificationsContentProps {
  data: ResumeData;
  darkMode: boolean;
}

export default function CertificationsContent({ data, darkMode }: CertificationsContentProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className={`p-3 rounded-xl ${
          darkMode ? 'bg-orange-900/50' : 'bg-orange-100'
        }`}>
          <Award size={32} className={darkMode ? 'text-orange-400' : 'text-orange-600'} />
        </div>
        <h2 className={`text-3xl font-bold ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Certifications & Achievements
        </h2>
      </div>

      <div className={`p-6 rounded-2xl ${
        darkMode ? 'bg-gradient-to-br from-orange-900/30 to-yellow-900/30' : 'bg-gradient-to-br from-orange-50 to-yellow-50'
      } border-2 ${
        darkMode ? 'border-orange-700/50' : 'border-orange-200'
      }`}>
        <div className="grid grid-cols-1 gap-3">
          {data.certifications.map((cert, index) => (
            <div
              key={index}
              className={`flex items-start space-x-3 p-4 rounded-xl ${
                darkMode ? 'bg-gray-800/50' : 'bg-white'
              } hover:scale-[1.02] transition-transform duration-200`}
            >
              <CheckCircle
                size={20}
                className={`flex-shrink-0 mt-0.5 ${
                  darkMode ? 'text-green-400' : 'text-green-600'
                }`}
              />
              <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                {cert}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Certs', value: data.certifications.length, icon: '🏆' },
          { label: 'Google Cloud', value: '1', icon: '☁️' },
          { label: 'IBM', value: '2', icon: '💼' },
          { label: 'Elite', value: '1', icon: '⭐' },
        ].map((stat, index) => (
          <div
            key={index}
            className={`p-4 rounded-xl text-center ${
              darkMode ? 'bg-gray-700/50' : 'bg-white'
            } border ${
              darkMode ? 'border-gray-600' : 'border-gray-200'
            }`}
          >
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className={`text-2xl font-bold mb-1 ${
              darkMode ? 'text-orange-400' : 'text-orange-600'
            }`}>
              {stat.value}
            </div>
            <div className={`text-xs ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <div className={`p-4 rounded-xl text-center ${
        darkMode ? 'bg-gray-700/50' : 'bg-orange-50'
      }`}>
        <p className={`text-sm ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          Committed to continuous learning and professional development
        </p>
      </div>
    </div>
  );
}
