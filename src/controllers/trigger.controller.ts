import { Request, Response } from 'express';
import { publishEmailJob } from '../services/qstash.service';

export async function triggerEmailJob(req: Request, res: Response) {
  await publishEmailJob('/api/jobs/email', 'user@emample.com');
  res.json({ message: 'Email job triggered' });
}
