import { Mail, Phone, Linkedin, Github, MapPin, Globe } from 'lucide-react';
import { ResumeData } from '../../data/resumeData';

interface ContactContentProps {
  data: ResumeData;
  darkMode: boolean;
}

export default function ContactContent({ data, darkMode }: ContactContentProps) {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: data.profile.email,
      link: `mailto:${data.profile.email}`,
      color: darkMode ? 'from-pink-900/30 to-red-900/30' : 'from-pink-50 to-red-50',
      iconColor: darkMode ? 'text-pink-400' : 'text-pink-600',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: data.profile.phone,
      link: `tel:${data.profile.phone}`,
      color: darkMode ? 'from-green-900/30 to-emerald-900/30' : 'from-green-50 to-emerald-50',
      iconColor: darkMode ? 'text-green-400' : 'text-green-600',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: data.profile.linkedin,
      link: `https://${data.profile.linkedin}`,
      color: darkMode ? 'from-blue-900/30 to-cyan-900/30' : 'from-blue-50 to-cyan-50',
      iconColor: darkMode ? 'text-blue-400' : 'text-blue-600',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: data.profile.github,
      link: `https://${data.profile.github}`,
      color: darkMode ? 'from-purple-900/30 to-indigo-900/30' : 'from-purple-50 to-indigo-50',
      iconColor: darkMode ? 'text-purple-400' : 'text-purple-600',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: data.profile.location,
      color: darkMode ? 'from-orange-900/30 to-yellow-900/30' : 'from-orange-50 to-yellow-50',
      iconColor: darkMode ? 'text-orange-400' : 'text-orange-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className={`p-3 rounded-xl ${
          darkMode ? 'bg-pink-900/50' : 'bg-pink-100'
        }`}>
          <Mail size={32} className={darkMode ? 'text-pink-400' : 'text-pink-600'} />
        </div>
        <h2 className={`text-3xl font-bold ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Get In Touch
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {contactInfo.map((contact, index) => {
          const IconComponent = contact.icon;
          return (
            <a
              key={index}
              href={contact.link}
              target={contact.link?.startsWith('http') ? '_blank' : undefined}
              rel={contact.link?.startsWith('http') ? 'noopener noreferrer' : undefined}
              className={`p-6 rounded-2xl bg-gradient-to-br ${contact.color} border-2 ${
                darkMode ? 'border-gray-700' : 'border-gray-200'
              } hover:scale-105 transition-transform duration-300 ${
                contact.link ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-xl ${
                  darkMode ? 'bg-gray-800/50' : 'bg-white'
                }`}>
                  <IconComponent size={24} className={contact.iconColor} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`text-sm font-medium mb-1 ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {contact.label}
                  </div>
                  <div className={`font-semibold break-words ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {contact.value}
                  </div>
                </div>
              </div>
            </a>
          );
        })}
      </div>

      <div className={`p-6 rounded-2xl ${
        darkMode ? 'bg-gradient-to-br from-blue-900/30 to-purple-900/30' : 'bg-gradient-to-br from-blue-50 to-purple-50'
      } border-2 ${
        darkMode ? 'border-blue-700/50' : 'border-blue-200'
      }`}>
        <div className="flex items-start space-x-4">
          <Globe size={24} className={darkMode ? 'text-blue-400' : 'text-blue-600'} />
          <div>
            <h3 className={`text-lg font-bold mb-2 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Languages
            </h3>
            <div className="flex flex-wrap gap-2">
              {data.languages.map((lang, index) => (
                <span
                  key={index}
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    darkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700'
                  }`}
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={`p-6 rounded-xl text-center ${
        darkMode ? 'bg-gray-700/50' : 'bg-gray-50'
      }`}>
        <p className={`font-semibold ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Open to Opportunities
        </p>
        <p className={`text-sm mt-1 ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          Feel free to reach out for internships, collaborations, or discussions
        </p>
      </div>
    </div>
  );
}
