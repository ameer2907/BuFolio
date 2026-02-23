import { Briefcase, Calendar, Building, CheckCircle } from 'lucide-react';
import { ResumeData } from '../../data/resumeData';

interface ExperienceContentProps {
  data: ResumeData;
  darkMode: boolean;
}

export default function ExperienceContent({ data, darkMode }: ExperienceContentProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className={`p-3 rounded-xl ${
          darkMode ? 'bg-red-900/50' : 'bg-red-100'
        }`}>
          <Briefcase size={32} className={darkMode ? 'text-red-400' : 'text-red-600'} />
        </div>
        <h2 className={`text-3xl font-bold ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Professional Experience
        </h2>
      </div>

      {data.experience.map((exp, index) => (
        <div
          key={index}
          className={`p-8 rounded-2xl ${
            darkMode ? 'bg-gradient-to-br from-red-900/30 to-orange-900/30' : 'bg-gradient-to-br from-red-50 to-orange-50'
          } border-2 ${
            darkMode ? 'border-red-700/50' : 'border-red-200'
          }`}
        >
          <div className="space-y-4">
            <div>
              <h3 className={`text-2xl font-bold mb-2 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                {exp.role}
              </h3>
              <div className="flex flex-wrap gap-4 items-center">
                <div className={`flex items-center space-x-2 ${
                  darkMode ? 'text-red-400' : 'text-red-600'
                }`}>
                  <Building size={18} />
                  <span className="font-semibold">{exp.company}</span>
                </div>
                <div className={`flex items-center space-x-2 ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  <Calendar size={18} />
                  <span>{exp.duration}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className={`font-semibold ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Key Responsibilities:
              </h4>
              {exp.responsibilities.map((responsibility, respIndex) => (
                <div
                  key={respIndex}
                  className="flex items-start space-x-3"
                >
                  <CheckCircle
                    size={20}
                    className={`flex-shrink-0 mt-0.5 ${
                      darkMode ? 'text-green-400' : 'text-green-600'
                    }`}
                  />
                  <p className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                    {responsibility}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}

      <div className={`p-6 rounded-xl ${
        darkMode ? 'bg-gray-700/50' : 'bg-gray-50'
      }`}>
        <h4 className={`font-semibold mb-3 ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Technical Skills Applied
        </h4>
        <div className="flex flex-wrap gap-2">
          {['Machine Learning', 'Data Preprocessing', 'Feature Engineering', 'Exploratory Analysis', 'Python'].map((skill, index) => (
            <span
              key={index}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                darkMode ? 'bg-red-900/50 text-red-300' : 'bg-red-100 text-red-700'
              }`}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
