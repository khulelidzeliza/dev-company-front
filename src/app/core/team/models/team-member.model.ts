export type TeamRole = 'frontend' | 'backend' | 'mobile' | 'devops' | 'design';

export type DeveloperFilter = 'all' | TeamRole;

export interface DeveloperExperience {
  period?: string;
  title?: string;
  description?: string;
}

export interface DeveloperProject {
  id: string;
  name?: string;
  description?: string;
  imageUrl?: string;
  techStack?: string[];
}

export interface DeveloperProfile {
  tagline?: string;
  bio?: string;
  location?: string;
  experienceYears?: number;
  joinedYear?: string;
  languages?: string[];
  focus?: string;
  primaryStack?: string[];
  secondaryStack?: string[];
  experience?: DeveloperExperience[];
  projects?: DeveloperProject[];
  githubUrl?: string;
  linkedinUrl?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: TeamRole;
  avatarUrl?: string;
  techStack?: string[];
  profile?: DeveloperProfile;
}
