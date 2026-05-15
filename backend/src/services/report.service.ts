import { Report } from '../types/refactor.types';

export class ReportService {
  public generateReport(title: string, originalScore: number, finalScore: number): Report {
    return {
      prTitle: `Refactor: ${title || 'Improve code quality and maintainability'}`,
      summary: `This PR introduces automated refactoring to improve code readability and maintainability. The code quality score improved from ${originalScore} to ${finalScore}.`,
      changes: [
        "Applied clean code principles",
        "Improved variable and function naming",
        "Reduced nesting depth",
        "Removed dead code or leftover debugging statements"
      ],
      benefits: [
        "Easier to read and understand",
        "Lower cognitive complexity",
        "More maintainable for future feature additions"
      ],
      risks: [
        "Potential edge-case behavior changes (requires thorough testing)"
      ],
      recommendedTests: [
        "Unit tests covering all original branches",
        "Integration tests for boundary conditions"
      ],
      reviewerNote: "Please review the generated unit tests and ensure all logic is preserved. This is an AI-generated patch."
    };
  }
}
