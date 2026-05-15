import { RefactorJob, RefactorJobDocument } from '../models/RefactorJob';
import { IRefactorJob } from '../types/refactor.types';

export class StorageService {
  private inMemoryDb: IRefactorJob[] = [];
  private useMongo = false;

  constructor() {
    this.useMongo = !!process.env.MONGO_URI;
  }

  public async saveJob(job: IRefactorJob): Promise<IRefactorJob> {
    if (this.useMongo) {
      try {
        const doc = new RefactorJob(job);
        await doc.save();
        return job;
      } catch (err) {
        console.error("Mongo Save Error, falling back to memory:", err);
        this.inMemoryDb.push(job);
        return job;
      }
    } else {
      this.inMemoryDb.push(job);
      return job;
    }
  }

  public async getAllJobs(): Promise<IRefactorJob[]> {
    if (this.useMongo) {
      try {
        const jobs = await RefactorJob.find().sort({ createdAt: -1 });
        return jobs.map(j => j.toObject());
      } catch (err) {
         console.error("Mongo fetch Error, falling back to memory:", err);
         return [...this.inMemoryDb].reverse();
      }
    }
    return [...this.inMemoryDb].reverse();
  }

  public async getJobById(jobId: string): Promise<IRefactorJob | null> {
     if (this.useMongo) {
       try {
         const job = await RefactorJob.findOne({ jobId });
         return job ? job.toObject() : null;
       } catch (err) {
         console.error("Mongo fetch Error, falling back to memory:", err);
         return this.inMemoryDb.find(j => j.jobId === jobId) || null;
       }
     }
     return this.inMemoryDb.find(j => j.jobId === jobId) || null;
  }
}
