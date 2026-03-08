import cors from 'cors';
import express from 'express';

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'api' });
});

app.get('/api/hello', (_req, res) => {
  res.json({
    message: 'Hello from the TypeScript API',
    now: new Date().toISOString()
  });
});

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
