export interface BusStop {
  id: number;
  name: string;
  icon: string;
  environment: 'city' | 'campus' | 'office' | 'tech';
  content: string;
  color: string;
}

export const busStops: BusStop[] = [
  { id: 0, name: "Welcome", icon: "Home", environment: "city", content: "welcome", color: "#3B82F6" },
  { id: 1, name: "Profile Summary", icon: "User", environment: "city", content: "summary", color: "#10B981" },
  { id: 2, name: "Education Hub", icon: "GraduationCap", environment: "campus", content: "education", color: "#8B5CF6" },
  { id: 3, name: "Skills Station", icon: "Code", environment: "tech", content: "skills", color: "#F59E0B" },
  { id: 4, name: "Experience Center", icon: "Briefcase", environment: "office", content: "experience", color: "#EF4444" },
  { id: 5, name: "Projects Plaza", icon: "Lightbulb", environment: "tech", content: "projects", color: "#06B6D4" },
  { id: 6, name: "Certifications Hall", icon: "Award", environment: "office", content: "certifications", color: "#F97316" },
  { id: 7, name: "Contact Terminal", icon: "Mail", environment: "city", content: "contact", color: "#EC4899" },
  { id: 8, name: "Destination", icon: "Flag", environment: "city", content: "destination", color: "#14B8A6" },
];
