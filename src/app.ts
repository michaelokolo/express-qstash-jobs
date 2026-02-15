import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import jobsRouter from './routes/jobs.route';

const app = express();
app.use(express.json());

app.use('/api/jobs', jobsRouter);

export default app;
