import { ScanResult } from './scanner';

export const printReport = (result: ScanResult) => {
  console.log('\n\x1b[36m\x1b[1mPatchPilot CLI — Code Quality Scan\x1b[0m');
  console.log(`\x1b[90mPath: ${result.path}\x1b[0m\n`);

  console.log('\x1b[33m\x1b[1mSummary:\x1b[0m');
  console.log(`Files Scanned:     ${result.filesScanned}`);
  console.log(`Lines of Code:     ${result.totalLines.toLocaleString()}`);
  console.log(`Functions Found:   ${result.functionCount}`);
  console.log(`Duplicate Lines:   ${result.duplicateLines}`);
  console.log(`Max Nesting Depth: ${result.maxNestingDepth}`);

  console.log('\n\x1b[33m\x1b[1mIssues:\x1b[0m');
  console.log(`High:   \x1b[31m${result.highIssues}\x1b[0m`);
  console.log(`Medium: \x1b[33m${result.mediumIssues}\x1b[0m`);
  console.log(`Low:    \x1b[34m${result.lowIssues}\x1b[0m`);
  console.log(`Total:  \x1b[1m${result.issueCount}\x1b[0m`);

  console.log('\n\x1b[33m\x1b[1mQuality Score:\x1b[0m');
  const scoreColor = result.qualityScore > 80 ? '\x1b[32m' : result.qualityScore > 60 ? '\x1b[33m' : '\x1b[31m';
  console.log(`${scoreColor}\x1b[1m${result.qualityScore}/100\x1b[0m`);

  console.log('\n\x1b[33m\x1b[1mEngineering Impact Estimate:\x1b[0m');
  console.log(`Estimated Time Saved: \x1b[32m${result.estimatedTimeSavedHours} hrs\x1b[0m`);
  console.log(`Estimated Cost Saved: \x1b[32m₹${result.estimatedCostSaved.toLocaleString()}\x1b[0m`);
  console.log(`Patch Confidence:     \x1b[36m${result.patchConfidence}%\x1b[0m`);

  console.log('\n\x1b[35m\x1b[1mSuggested Next Steps:\x1b[0m');
  console.log('1. Refactor deeply nested functions');
  console.log('2. Remove duplicate logic');
  console.log('3. Improve unclear variable names');
  console.log('4. Add tests for critical paths\n');
};
