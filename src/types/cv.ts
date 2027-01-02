export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface ProjectItem {
  title: string;
  period: string;
  bullets: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
}

export interface SkillItem {
  category: string;
  items: string;
}

export interface CustomEntryItem {
  title: string;
  subtitle: string;
  location: string;
  period: string;
  bullets: string[];
}

export type BuiltInSectionType =
  | "profile"
  | "experience"
  | "projects"
  | "education"
  | "skills";

export type SectionType = BuiltInSectionType | "custom";

export interface CvSection {
  id: string;
  type: SectionType;
  title: string;
}

export interface CvData {
  name: string;
  phone: string;
  email: string;
  location: string;
  linkedin: string;
  github: string;
  summary: string;
  sections: CvSection[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  skills: SkillItem[];
  customEntries: Record<string, CustomEntryItem[]>;
}

export type PresetKey = "webdev" | "data";

export interface CvAppearance {
  fontFamily: string;
  fontSize: string;
  marginV: string;
  marginH: string;
}