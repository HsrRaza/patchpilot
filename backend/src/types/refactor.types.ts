export interface Issue {
  type: string;
  severity: "low" | "medium" | "high";
  description: string;
  lineHint: string;
}

export interface Complexity {
  linesOfCode: number;
  functionCount: number;
  maxNestingDepth: number;
  duplicateLines: number;
  complexityLevel: "low" | "medium" | "high";
}

export interface Report {
  prTitle: string;
  summary: string;
  changes: string[];
  benefits: string[];
  risks: string[];
  recommendedTests: string[];
  reviewerNote: string;
}

export interface ImpactMetrics {
  issuesDetected: number;
  patchesGenerated: number;
  testsCreated: number;
  qualityImprovement: number;
  estimatedTimeSavedHours: number;
  estimatedCostSaved: number;
  patchConfidence: number;
  reviewEffortReduced: number;
}

export interface IRefactorJob {
  jobId: string;
  status: string;
  title: string;
  language: string;
  mode: string;
  originalCode: string;
  refactoredCode: string;
  issues: Issue[];
  suggestions: string[];
  qualityBefore: number;
  qualityAfter: number;
  complexity: Complexity;
  tests: string;
  report: Report;
  riskLevel: string;
  filesChanged: number;
  impactMetrics: ImpactMetrics;
  createdAt: string;
}

export interface RefactorRequest {
  title?: string;
  language: string;
  mode: string;
  code: string;
}
