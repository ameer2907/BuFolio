import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BusStop } from '../types/bus';
import { ResumeData } from '../data/resumeData';
import WelcomeContent from './stops/WelcomeContent';
import SummaryContent from './stops/SummaryContent';
import EducationContent from './stops/EducationContent';
import SkillsContent from './stops/SkillsContent';
import ExperienceContent from './stops/ExperienceContent';
import ProjectsContent from './stops/ProjectsContent';
import CertificationsContent from './stops/CertificationsContent';
import ContactContent from './stops/ContactContent';
import DestinationContent from './stops/DestinationContent';

interface StopPanelProps {
  stop: BusStop;
  resumeData: ResumeData;
  onNext?: () => void;
  onPrevious?: () => void;
  darkMode: boolean;
}

export default function StopPanel({ stop, resumeData, onNext, onPrevious, darkMode }: StopPanelProps) {
  const getContent = () => {
    switch (stop.content) {
      case 'welcome':
        return <WelcomeContent data={resumeData} darkMode={darkMode} />;
      case 'summary':
        return <SummaryContent data={resumeData} darkMode={darkMode} />;
      case 'education':
        return <EducationContent data={resumeData} darkMode={darkMode} />;
      case 'skills':
        return <SkillsContent data={resumeData} darkMode={darkMode} />;
      case 'experience':
        return <ExperienceContent data={resumeData} darkMode={darkMode} />;
      case 'projects':
        return <ProjectsContent data={resumeData} darkMode={darkMode} />;
      case 'certifications':
        return <CertificationsContent data={resumeData} darkMode={darkMode} />;
      case 'contact':
        return <ContactContent data={resumeData} darkMode={darkMode} />;
      case 'destination':
        return <DestinationContent data={resumeData} darkMode={darkMode} />;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-32 z-40 flex justify-center px-4 animate-slide-up">
      <div className={`w-full max-w-4xl ${
        darkMode ? 'bg-gray-800/95' : 'bg-white/95'
      } backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden`}>
        <div
          className="h-2"
          style={{ backgroundColor: stop.color }}
        />

        <div className="p-8 max-h-[60vh] overflow-y-auto">
          {getContent()}
        </div>

        <div className={`flex justify-between items-center p-6 border-t ${
          darkMode ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <button
            onClick={onPrevious}
            disabled={!onPrevious}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              onPrevious
                ? darkMode
                  ? 'bg-gray-700 hover:bg-gray-600 text-white'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                : 'opacity-0 cursor-not-allowed'
            }`}
          >
            <ChevronLeft size={20} />
            <span>Previous</span>
          </button>

          <div className={`text-sm font-medium ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {stop.name}
          </div>

          <button
            onClick={onNext}
            disabled={!onNext}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              onNext
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg'
                : 'opacity-0 cursor-not-allowed'
            }`}
          >
            <span>Next Stop</span>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(100px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
