import express from 'express';
import { router as userRouter } from './routes/users.js';
import { router as workspaceRouter } from './routes/workspaces.js';
import { router as billingRouter } from './routes/billing.js';

const app = express();
app.use(express.json());

app.use('/users', userRouter);
app.use('/workspaces', workspaceRouter);
app.use('/billing', billingRouter);

// Minimal error handler (intentionally generic to meet requirement #4)
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err.message);
  res.status(500).json({ error: 'Something went wrong' });
});

const port = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => console.log(`Server listening on ${port}`));
}

export default app;