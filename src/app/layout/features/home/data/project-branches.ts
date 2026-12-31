import { ProjectBranch } from '../../../../core/project-graph/models/project-branch.model';

export const PROJECT_BRANCHES: ProjectBranch[] = [
  { key: 'design',  from: 90,  to: 470, lane: 150, commits: 3 },
  { key: 'api',     from: 190, to: 660, lane: 330, commits: 4 },
  { key: 'website', from: 290, to: 800, lane: 60,  commits: 4 },
  { key: 'app',     from: 400, to: 800, lane: 420, commits: 3 },
];