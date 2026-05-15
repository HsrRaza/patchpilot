import { Router } from 'express';
import { runRefactor, storageService } from '../controllers/refactor.controller';

const router = Router();

router.post('/refactor', runRefactor);

router.get('/jobs', async (req, res) => {
  const jobs = await storageService.getAllJobs();
  res.json(jobs);
});

router.get('/jobs/:id', async (req, res) => {
  const job = await storageService.getJobById(req.params.id);
  if (job) {
    res.json(job);
  } else {
    res.status(404).json({ message: "Job not found" });
  }
});

export default router;
