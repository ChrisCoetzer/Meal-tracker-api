import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import yaml from 'js-yaml';
import fs from 'fs';
import authRoutes from './routes/authRoutes.js';
import mealRoutes from './routes/mealRoutes.js';
import logRoutes from './routes/logRoutes.js';
import planRoutes from './routes/planRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(morgan('tiny'));

let specs;
try {
  specs = yaml.load(fs.readFileSync('./docs/openapi.yaml', 'utf8'));
} catch (error) {
  console.log('Failed to load OpenAPI specification', error);
  process.exit(1);
}

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/meals', mealRoutes);
app.use('/api/logs', logRoutes);
app.use('/api/plans', planRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((err, req, res, next) => {
  console.error(err);

  let status = err.status || 500;
  let message = err.message || 'Internal Server Error';

  if (err.code === 'P2002') {
    status = 409;
    message = 'Unique constraint violation';
  }

  if (err.code === 'P2003') {
    status = 409;
    message = 'Resource is still referenced by another record';
  }

  if (err.code === 'P2025') {
    status = 404;
    message = 'Resource not found';
  }

  res.status(status).json({
    error: message,
  });
});

app.listen(PORT, () => {
  console.log(`Meal Tracker API running on port ${PORT}`);
});
