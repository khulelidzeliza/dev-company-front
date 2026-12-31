import { DeveloperProfile, TeamMember } from '../models/team-member.model';

const SECONDARY_STACKS: Record<string, string[]> = {
  '1': ['Tailwind', 'Jest', 'Git', 'Figma'],
  '2': ['Vite', 'Pinia', 'Jest', 'Git'],
  '3': ['Express', 'REST', 'Git', 'Linux'],
  '4': ['Docker', 'Git', 'CI/CD', 'Linux'],
  '5': ['Git', 'Figma', 'REST', 'Firebase'],
  '6': ['Git', 'Figma', 'REST', 'Firebase'],
  '7': ['Linux', 'Terraform', 'Git', 'GitHub Actions'],
  '8': ['FigJam', 'Notion', 'Framer', 'Git']
};

const BASE_DEVELOPERS: TeamMember[] = [
  { id: '1', name: '', role: 'frontend', techStack: ['React', 'TypeScript', 'Next.js'] },
  { id: '2', name: '', role: 'frontend', techStack: ['Vue', 'Nuxt', 'Tailwind'] },
  { id: '3', name: '', role: 'backend', techStack: ['Node.js', 'PostgreSQL', 'Docker'] },
  { id: '4', name: '', role: 'backend', techStack: ['Go', 'Redis', 'gRPC'] },
  { id: '5', name: '', role: 'mobile', techStack: ['Flutter', 'Dart', 'Firebase'] },
  { id: '6', name: '', role: 'mobile', techStack: ['React Native', 'TypeScript', 'Expo'] },
  { id: '7', name: '', role: 'devops', techStack: ['Docker', 'Kubernetes', 'CI/CD'] },
  { id: '8', name: '', role: 'design', techStack: ['Figma', 'Design Systems', 'Prototyping'] }
];

const buildProfile = (developer: TeamMember): DeveloperProfile => {
  const primaryStack = developer.techStack ?? [];
  const secondaryStack = SECONDARY_STACKS[developer.id] ?? [];

  return {
    primaryStack,
    secondaryStack,
    experience: [{}, {}, {}],
    projects: [
      { id: developer.id + '-1', techStack: primaryStack.slice(0, 2) },
      { id: developer.id + '-2', techStack: [primaryStack[2] ?? '', secondaryStack[0] ?? ''].filter(Boolean) }
    ],
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://www.linkedin.com'
  };
};

export const DEVELOPERS: TeamMember[] = BASE_DEVELOPERS.map((developer) => ({
  ...developer,
  profile: buildProfile(developer)
}));
