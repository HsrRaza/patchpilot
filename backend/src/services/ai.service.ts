import { GoogleGenerativeAI } from '@google/generative-ai';

export class AiService {
  private provider: string;
  private genAI: GoogleGenerativeAI | null = null;

  constructor() {
    this.provider = process.env.AI_PROVIDER || 'mock';
    if (this.provider === 'gemini' && process.env.GEMINI_API_KEY) {
      this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    }
  }

  public async getRefactoredCode(code: string, language: string, mode: string): Promise<string> {
    if (this.provider === 'mock' || !this.genAI) {
      return this.getMockRefactoredCode(code);
    }

    try {
      const model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const prompt = `
You are a senior software engineer.
Refactor the following ${language} code for ${mode}.
Rules:
- Preserve original behavior
- Do not remove important logic
- Improve readability
- Improve naming
- Reduce duplication
- Reduce nesting
- Keep same language
- Return only code
- No markdown
- No explanation

Code:
${code}
`;
      const result = await model.generateContent(prompt);
      const response = await result.response;
      let text = response.text();
      // Remove markdown code blocks if any
      text = text.replace(/```[a-z]*\n/gi, '').replace(/```/g, '');
      return text.trim();
    } catch (error) {
      console.error("AI Refactor Error:", error);
      return this.getMockRefactoredCode(code); // Fallback
    }
  }

  public async getSuggestions(code: string): Promise<string[]> {
    if (this.provider === 'mock' || !this.genAI) {
      return [
        "Use guard clauses to reduce nesting",
        "Extract magic numbers into constants",
        "Rename variables to be more descriptive"
      ];
    }
    
    try {
      const model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const prompt = `
You are a code quality auditor.
Analyze the following code and provide exactly 3-5 specific suggestions for improvement.
Return only a JSON array of strings.
No markdown.

Code:
${code}
`;
      const result = await model.generateContent(prompt);
      const response = await result.response;
      let text = response.text();
      text = text.replace(/```[a-z]*\n/gi, '').replace(/```/g, '').trim();
      return JSON.parse(text);
    } catch (error) {
      console.error("AI Suggestions Error:", error);
      return [
        "Use guard clauses to reduce nesting",
        "Extract magic numbers into constants",
        "Rename variables to be more descriptive"
      ];
    }
  }

  public async getTests(code: string, language: string): Promise<string> {
    if (this.provider === 'mock' || !this.genAI) {
      return this.getMockTestsCode(code, language);
    }

    try {
      const model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const prompt = `
You are a test engineer.
Generate unit tests for the following ${language} code.
Cover normal cases and edge cases.
Return only test code.
No markdown.

Code:
${code}
`;
      const result = await model.generateContent(prompt);
      const response = await result.response;
      let text = response.text();
      text = text.replace(/```[a-z]*\n/gi, '').replace(/```/g, '');
      return text.trim();
    } catch (error) {
       console.error("AI Test Error:", error);
       return this.getMockTestsCode(code, language);
    }
  }

  private getMockRefactoredCode(code: string): string {
    if (code.includes('check(u)') && code.includes('u.email') && code.includes('u.age > 18')) {
      return `function isValidAdultUser(user) {\n  if (!user) return false;\n  if (!user.email) return false;\n  if (user.age <= 18) return false;\n\n  return true;\n}`;
    }
    // Return original with small modification
    return `// Refactored by PatchPilot\n${code}`;
  }

  private getMockTestsCode(code: string, language: string): string {
     if (code.includes('check(u)') || code.includes('isValidAdultUser')) {
        return `describe("isValidAdultUser", () => {\n  test("returns false when user is null", () => {\n    expect(isValidAdultUser(null)).toBe(false);\n  });\n\n  test("returns false when email is missing", () => {\n    expect(isValidAdultUser({ age: 22 })).toBe(false);\n  });\n\n  test("returns false when user is not adult", () => {\n    expect(isValidAdultUser({ email: "a@test.com", age: 18 })).toBe(false);\n  });\n\n  test("returns true for valid adult user", () => {\n    expect(isValidAdultUser({ email: "a@test.com", age: 22 })).toBe(true);\n  });\n});`;
     }
     return `// Tests generated for ${language}\ntest("default test", () => {\n  expect(true).toBe(true);\n});`;
  }
}
