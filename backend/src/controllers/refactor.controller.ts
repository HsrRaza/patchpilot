import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { AnalyzerService } from '../services/analyzer.service';
import { ScoreService } from '../services/score.service';
import { AiService } from '../services/ai.service';
import { ReportService } from '../services/report.service';
import { StorageService } from '../services/storage.service';
import { RefactorRequest, IRefactorJob } from '../types/refactor.types';

const analyzerService = new AnalyzerService();
const scoreService = new ScoreService();
const aiService = new AiService();
const reportService = new ReportService();
export const storageService = new StorageService(); // Exported for routes

export const runRefactor = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, language, mode, code }: RefactorRequest = req.body;

    if (!code || !language || !mode) {
      res.status(400).json({ status: "failed", message: "Code, language, and mode are required." });
      return;
    }

    const jobTitle = title || "Untitled Refactor Job";
    
    // 2. Analyze original code
    const originalAnalysis = analyzerService.analyzeCode(code);
    
    // 3. Calculate qualityBefore
    const qualityBefore = scoreService.calculateScore(originalAnalysis.issues);
    
    // 4. Generate refactored code
    const refactoredCode = await aiService.getRefactoredCode(code, language, mode);
    
    // 5. Generate Suggestions
    const suggestions = await aiService.getSuggestions(code);

    // 6. Analyze refactored code
    const refactoredAnalysis = analyzerService.analyzeCode(refactoredCode);
    const qualityAfter = scoreService.calculateScore(refactoredAnalysis.issues);
    
    // 7. Generate Tests
    const tests = await aiService.getTests(refactoredCode, language);
    
    // 8. Generate Review Report
    const report = reportService.generateReport(jobTitle, qualityBefore, qualityAfter);

    // Calculate files changed (for now it's still 1 as we process one snippet, but logic is cleaner)
    const filesChanged = 1; 

    const job: IRefactorJob = {
      jobId: uuidv4(),
      status: "completed",
      title: jobTitle,
      language,
      mode,
      originalCode: code,
      refactoredCode,
      issues: originalAnalysis.issues,
      suggestions,
      qualityBefore,
      qualityAfter,
      complexity: originalAnalysis.complexity,
      tests,
      report,
      riskLevel: qualityAfter > 80 ? "low" : "medium",
      filesChanged,
      createdAt: new Date().toISOString()
    };

    // 9. Save Job
    await storageService.saveJob(job);

    // 10. Return complete response
    res.json(job);
  } catch (error) {
    console.error("Refactor Pipeline Error:", error);
    res.status(500).json({ status: "failed", message: "Internal server error during refactoring." });
  }
};
