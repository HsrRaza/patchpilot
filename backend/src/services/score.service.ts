import { Issue } from '../types/refactor.types';

export class ScoreService {
  public calculateScore(issues: Issue[]): number {
    let score = 100;

    for (const issue of issues) {
      switch (issue.type) {
        case 'Large Function/File':
          score -= 10;
          break;
        case 'Deep Nesting':
          score -= 15;
          break;
        case 'Code Duplication':
          score -= 10;
          break;
        case 'Poor Naming':
          score -= 5;
          break;
        case 'Debug Code Leftover':
          score -= 5;
          break;
        case 'Missing Error Handling':
          score -= 5;
          break;
        case 'Magic Number':
          score -= 5;
          break;
        case 'Empty Catch Block':
          score -= 15;
          break;
        default:
          score -= 2;
      }
    }

    return Math.max(20, score);
  }

}
