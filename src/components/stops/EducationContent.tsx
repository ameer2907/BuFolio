import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { ResumeData } from '../../data/resumeData';

interface EducationContentProps {
  data: ResumeData;
  darkMode: boolean;
}

export default function EducationContent({ data, darkMode }: EducationContentProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className={`p-3 rounded-xl ${
          darkMode ? 'bg-purple-900/50' : 'bg-purple-100'
        }`}>
          <GraduationCap size={32} className={darkMode ? 'text-purple-400' : 'text-purple-600'} />
        </div>
        <h2 className={`text-3xl font-bold ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Education
        </h2>
      </div>

      <div className={`p-8 rounded-2xl ${
        darkMode ? 'bg-gradient-to-br from-purple-900/30 to-pink-900/30' : 'bg-gradient-to-br from-purple-50 to-pink-50'
      } border-2 ${
        darkMode ? 'border-purple-700/50' : 'border-purple-200'
      }`}>
        <div className="space-y-4">
          <div>
            <h3 className={`text-2xl font-bold mb-2 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {data.education.degree}
            </h3>
            <p className={`text-lg ${
              darkMode ? 'text-purple-400' : 'text-purple-600'
            }`}>
              {data.education.institution}
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <div className={`flex items-center space-x-2 ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <MapPin size={18} />
              <span>{data.education.location}</span>
            </div>
            <div className={`flex items-center space-x-2 ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <Calendar size={18} />
              <span>{data.education.duration}</span>
            </div>
          </div>

          <div className={`inline-flex items-center space-x-3 px-6 py-3 rounded-xl ${
            darkMode ? 'bg-purple-900/50' : 'bg-white'
          } border-2 ${
            darkMode ? 'border-purple-600' : 'border-purple-300'
          }`}>
            <Award className={darkMode ? 'text-purple-400' : 'text-purple-600'} size={24} />
            <div>
              <div className={`text-sm ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                CGPA
              </div>
              <div className={`text-2xl font-bold ${
                darkMode ? 'text-purple-400' : 'text-purple-600'
              }`}>
                {data.education.cgpa}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`p-6 rounded-xl ${
        darkMode ? 'bg-gray-700/50' : 'bg-gray-50'
      }`}>
        <h4 className={`font-semibold mb-3 ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Specialization Areas
        </h4>
        <div className="flex flex-wrap gap-2">
          {['Data Science', 'Artificial Intelligence', 'Machine Learning', 'Deep Learning'].map((area, index) => (
            <span
              key={index}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                darkMode ? 'bg-purple-900/50 text-purple-300' : 'bg-purple-100 text-purple-700'
              }`}
            >
              {area}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
