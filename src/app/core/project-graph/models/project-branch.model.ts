export interface ProjectBranch {
  key: string;
  from: number;
  to: number;
  lane: number;
  commits: number;
}

export interface GraphBranch {
  key: string;
  path: string;
  dots: number[];
  lane: number;
  labelX: number;
  labelY: number;
}