import { Code, Database, Globe, Wrench, Heart } from 'lucide-react';
import { ResumeData } from '../../data/resumeData';

interface SkillsContentProps {
  data: ResumeData;
  darkMode: boolean;
}

export default function SkillsContent({ data, darkMode }: SkillsContentProps) {
  const skillCategories = [
    {
      title: 'Programming',
      icon: Code,
      skills: data.skills.programming,
      color: darkMode ? 'from-orange-900/30 to-red-900/30' : 'from-orange-50 to-red-50',
      iconColor: darkMode ? 'text-orange-400' : 'text-orange-600',
      bgColor: darkMode ? 'bg-orange-900/50' : 'bg-orange-100',
      badgeColor: darkMode ? 'bg-orange-900/50 text-orange-300' : 'bg-orange-100 text-orange-700',
    },
    {
      title: 'Web Technologies',
      icon: Globe,
      skills: data.skills.webTechnologies,
      color: darkMode ? 'from-blue-900/30 to-cyan-900/30' : 'from-blue-50 to-cyan-50',
      iconColor: darkMode ? 'text-blue-400' : 'text-blue-600',
      bgColor: darkMode ? 'bg-blue-900/50' : 'bg-blue-100',
      badgeColor: darkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700',
    },
    {
      title: 'Data & AI',
      icon: Database,
      skills: data.skills.dataAI,
      color: darkMode ? 'from-purple-900/30 to-pink-900/30' : 'from-purple-50 to-pink-50',
      iconColor: darkMode ? 'text-purple-400' : 'text-purple-600',
      bgColor: darkMode ? 'bg-purple-900/50' : 'bg-purple-100',
      badgeColor: darkMode ? 'bg-purple-900/50 text-purple-300' : 'bg-purple-100 text-purple-700',
    },
    {
      title: 'Tools',
      icon: Wrench,
      skills: data.skills.tools,
      color: darkMode ? 'from-green-900/30 to-emerald-900/30' : 'from-green-50 to-emerald-50',
      iconColor: darkMode ? 'text-green-400' : 'text-green-600',
      bgColor: darkMode ? 'bg-green-900/50' : 'bg-green-100',
      badgeColor: darkMode ? 'bg-green-900/50 text-green-300' : 'bg-green-100 text-green-700',
    },
    {
      title: 'Soft Skills',
      icon: Heart,
      skills: data.skills.softSkills,
      color: darkMode ? 'from-pink-900/30 to-rose-900/30' : 'from-pink-50 to-rose-50',
      iconColor: darkMode ? 'text-pink-400' : 'text-pink-600',
      bgColor: darkMode ? 'bg-pink-900/50' : 'bg-pink-100',
      badgeColor: darkMode ? 'bg-pink-900/50 text-pink-300' : 'bg-pink-100 text-pink-700',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className={`p-3 rounded-xl ${
          darkMode ? 'bg-orange-900/50' : 'bg-orange-100'
        }`}>
          <Code size={32} className={darkMode ? 'text-orange-400' : 'text-orange-600'} />
        </div>
        <h2 className={`text-3xl font-bold ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Technical Skills
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skillCategories.map((category, index) => {
          const IconComponent = category.icon;
          return (
            <div
              key={index}
              className={`p-6 rounded-2xl bg-gradient-to-br ${category.color} border-2 ${
                darkMode ? 'border-gray-700' : 'border-gray-200'
              }`}
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className={`p-2 rounded-lg ${category.bgColor}`}>
                  <IconComponent size={24} className={category.iconColor} />
                </div>
                <h3 className={`text-xl font-bold ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium ${category.badgeColor}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className={`p-4 rounded-xl text-center ${
        darkMode ? 'bg-gray-700/50' : 'bg-gray-50'
      }`}>
        <p className={`text-sm ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          Continuously learning and expanding skill set
        </p>
      </div>
    </div>
  );
}
