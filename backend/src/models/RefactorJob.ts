import mongoose, { Schema, Document } from 'mongoose';
import { IRefactorJob } from '../types/refactor.types';

export type RefactorJobDocument = IRefactorJob & Document;

const IssueSchema = new Schema({
  type: { type: String, required: true },
  severity: { type: String, enum: ['low', 'medium', 'high'], required: true },
  description: { type: String, required: true },
  lineHint: { type: String, required: true }
}, { _id: false });

const ComplexitySchema = new Schema({
  linesOfCode: { type: Number, required: true },
  functionCount: { type: Number, required: true },
  maxNestingDepth: { type: Number, required: true },
  duplicateLines: { type: Number, required: true },
  complexityLevel: { type: String, enum: ['low', 'medium', 'high'], required: true }
}, { _id: false });

const ReportSchema = new Schema({
  prTitle: { type: String, required: true },
  summary: { type: String, required: true },
  changes: [{ type: String }],
  benefits: [{ type: String }],
  risks: [{ type: String }],
  recommendedTests: [{ type: String }],
  reviewerNote: { type: String, required: true }
}, { _id: false });

const RefactorJobSchema = new Schema({
  jobId: { type: String, required: true, unique: true },
  status: { type: String, required: true },
  title: { type: String, required: true },
  language: { type: String, required: true },
  mode: { type: String, required: true },
  originalCode: { type: String, required: true },
  refactoredCode: { type: String },
  issues: [IssueSchema],
  suggestions: [{ type: String }],
  qualityBefore: { type: Number, required: true },
  qualityAfter: { type: Number },
  complexity: ComplexitySchema,
  tests: { type: String },
  report: ReportSchema,
  riskLevel: { type: String },
  filesChanged: { type: Number, default: 1 },
  createdAt: { type: String, required: true }
});

export const RefactorJob = mongoose.model<RefactorJobDocument>('RefactorJob', RefactorJobSchema);
