import { Receiver } from '@upstash/qstash';
import { Request, NextFunction, Response } from 'express';

const receiver = new Receiver({
  currentSigningKey: process.env.QSTASH_CURRENT_SIGNING_KEY!,
  nextSigningKey: process.env.QSTASH_NEXT_SIGNING_KEY!,
});

export async function verifyQstash(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const signature = req.header('upstash-signature') as string;

    await receiver.verify({
      signature,
      body: JSON.stringify(req.body),
    });
    next();
  } catch (error) {
    res.status(401).json({ message: 'Unauthorized' });
  }
}
