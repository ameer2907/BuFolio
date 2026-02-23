import { Lightbulb, Rocket, Clock } from 'lucide-react';
import { ResumeData } from '../../data/resumeData';

interface ProjectsContentProps {
  data: ResumeData;
  darkMode: boolean;
}

export default function ProjectsContent({ data, darkMode }: ProjectsContentProps) {
  const getProjectColor = (index: number) => {
    const colors = [
      {
        gradient: darkMode ? 'from-cyan-900/30 to-blue-900/30' : 'from-cyan-50 to-blue-50',
        border: darkMode ? 'border-cyan-700/50' : 'border-cyan-200',
        badge: darkMode ? 'bg-cyan-900/50 text-cyan-300' : 'bg-cyan-100 text-cyan-700',
      },
      {
        gradient: darkMode ? 'from-green-900/30 to-emerald-900/30' : 'from-green-50 to-emerald-50',
        border: darkMode ? 'border-green-700/50' : 'border-green-200',
        badge: darkMode ? 'bg-green-900/50 text-green-300' : 'bg-green-100 text-green-700',
      },
      {
        gradient: darkMode ? 'from-purple-900/30 to-pink-900/30' : 'from-purple-50 to-pink-50',
        border: darkMode ? 'border-purple-700/50' : 'border-purple-200',
        badge: darkMode ? 'bg-purple-900/50 text-purple-300' : 'bg-purple-100 text-purple-700',
      },
      {
        gradient: darkMode ? 'from-orange-900/30 to-red-900/30' : 'from-orange-50 to-red-50',
        border: darkMode ? 'border-orange-700/50' : 'border-orange-200',
        badge: darkMode ? 'bg-orange-900/50 text-orange-300' : 'bg-orange-100 text-orange-700',
      },
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className={`p-3 rounded-xl ${
          darkMode ? 'bg-cyan-900/50' : 'bg-cyan-100'
        }`}>
          <Lightbulb size={32} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
        </div>
        <h2 className={`text-3xl font-bold ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Projects
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.projects.map((project, index) => {
          const colors = getProjectColor(index);
          return (
            <div
              key={index}
              className={`p-6 rounded-2xl bg-gradient-to-br ${colors.gradient} border-2 ${colors.border} hover:scale-105 transition-transform duration-300`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <Rocket size={24} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
                    <h3 className={`text-lg font-bold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {project.title}
                    </h3>
                  </div>
                  {project.status && (
                    <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold ${
                      darkMode ? 'bg-yellow-900/50 text-yellow-300' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      <Clock size={14} />
                      <span>{project.status}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  {project.description.map((desc, descIndex) => (
                    <div
                      key={descIndex}
                      className="flex items-start space-x-2"
                    >
                      <div className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${
                        darkMode ? 'bg-cyan-400' : 'bg-cyan-600'
                      }`} />
                      <p className={`text-sm ${
                        darkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={`p-6 rounded-xl text-center ${
        darkMode ? 'bg-gray-700/50' : 'bg-cyan-50'
      }`}>
        <p className={`font-semibold ${
          darkMode ? 'text-cyan-400' : 'text-cyan-600'
        }`}>
          {data.projects.length} Projects Completed
        </p>
        <p className={`text-sm mt-1 ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          Focused on Data Science, AI, and Full-Stack Development
        </p>
      </div>
    </div>
  );
}
