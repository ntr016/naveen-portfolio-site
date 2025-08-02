export interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface Experience {
  company: string;
  period: string;
  achievements: string[];
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  highlights: string[];
}

export interface Skill {
  name: string;
  url: string;
}

export interface SectionDividerProps {
  flip?: boolean;
}
