import express from 'express';
import morgan from 'morgan';
import { config } from './config/index';
import authRoutes from './routes/authRoutes';

const app = express();

app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/auth', authRoutes);

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
});

export default app;