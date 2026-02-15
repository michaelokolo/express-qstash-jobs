import { Request, Response } from 'express';
import { sendEmail } from '../services/email.service';

export async function sendEmailJob(req: Request, res: Response) {
  const { email } = req.body;
  await sendEmail(email);
  res.json({ message: 'Email job processed' });
}
