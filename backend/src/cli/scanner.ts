import fs from 'fs';
import path from 'path';
import { AnalyzerService } from '../services/analyzer.service';
import { ScoreService } from '../services/score.service';

const analyzerService = new AnalyzerService();
const scoreService = new ScoreService();

export interface ScanResult {
  filesScanned: number;
  totalLines: number;
  functionCount: number;
  duplicateLines: number;
  maxNestingDepth: number;
  consoleLogCount: number;
  todoCount: number;
  issueCount: number;
  highIssues: number;
  mediumIssues: number;
  lowIssues: number;
  qualityScore: number;
  estimatedTimeSavedHours: number;
  estimatedCostSaved: number;
  patchConfidence: number;
  path: string;
}

export class Scanner {
  private supportedExtensions = ['.js', '.jsx', '.ts', '.tsx', '.py', '.java'];
  private ignoreDirs = ['node_modules', 'dist', 'build', '.git', 'coverage', '.next', 'out'];

  public async scan(rootPath: string): Promise<ScanResult> {
    const files = this.getFiles(rootPath);
    let totalLines = 0;
    let functionCount = 0;
    let duplicateLines = 0;
    let maxNestingDepth = 0;
    let consoleLogCount = 0;
    let todoCount = 0;
    let highIssues = 0;
    let mediumIssues = 0;
    let lowIssues = 0;
    let totalIssues = 0;
    let totalQualityScore = 0;

    if (files.length === 0) {
      throw new Error('No supported source files found.');
    }

    for (const file of files) {
      try {
        const content = fs.readFileSync(file, 'utf8');
        const analysis = analyzerService.analyzeCode(content);
        const score = scoreService.calculateScore(analysis.issues);

        totalLines += analysis.complexity.linesOfCode;
        functionCount += analysis.complexity.functionCount;
        duplicateLines += analysis.complexity.duplicateLines;
        maxNestingDepth = Math.max(maxNestingDepth, analysis.complexity.maxNestingDepth);

        analysis.issues.forEach(issue => {
          totalIssues++;
          if (issue.severity === 'high') highIssues++;
          else if (issue.severity === 'medium') mediumIssues++;
          else lowIssues++;

          if (issue.type === 'Debug Code Leftover') consoleLogCount++;
          if (issue.type === 'Unresolved TODO') todoCount++;
        });

        totalQualityScore += score;
      } catch (err) {
        // Skip unreadable files
      }
    }

    const qualityScore = Math.round(totalQualityScore / files.length);
    const estimatedTimeSavedMinutes = totalIssues * 10 + (100 - qualityScore);
    const estimatedTimeSavedHours = Number((estimatedTimeSavedMinutes / 60).toFixed(1));
    const estimatedCostSaved = Math.round(estimatedTimeSavedHours * 800);
    const patchConfidence = Math.min(98, qualityScore + 10);

    return {
      filesScanned: files.length,
      totalLines,
      functionCount,
      duplicateLines,
      maxNestingDepth,
      consoleLogCount,
      todoCount,
      issueCount: totalIssues,
      highIssues,
      mediumIssues,
      lowIssues,
      qualityScore,
      estimatedTimeSavedHours,
      estimatedCostSaved,
      patchConfidence,
      path: rootPath
    };
  }

  private getFiles(dir: string, allFiles: string[] = []): string[] {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const name = path.join(dir, file);
      if (fs.statSync(name).isDirectory()) {
        if (!this.ignoreDirs.includes(file)) {
          this.getFiles(name, allFiles);
        }
      } else {
        if (this.supportedExtensions.includes(path.extname(name))) {
          allFiles.push(name);
        }
      }
    }
    return allFiles;
  }
}
