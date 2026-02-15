import { Router } from 'express';
import { sendEmailJob } from '../controllers/jobs.controller';
import { verifyQstash } from '../middleware/verifyQstash';
import { triggerEmailJob } from '../controllers/trigger.controller';

const router = Router();

router.post('/email', verifyQstash, sendEmailJob);
router.post('/trigger', triggerEmailJob);

export default router;
