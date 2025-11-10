import express from 'express';
import { router as userRouter } from './routes/users.js';
import { router as workspaceRouter } from './routes/workspaces.js';
import { router as billingRouter } from './routes/billing.js';

const app = express();
app.use(express.json());

app.use('/users', userRouter);
app.use('/workspaces', workspaceRouter);
app.use('/billing', billingRouter);

// Minimal error handler (still intentionally generic, but now returns consistent shape)
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  const code = err.code || 'INTERNAL_ERROR';
  const message = err.message || 'Something went wrong';
  console.error('Unhandled Error:', code, message);
  res.status(status).json({ code, message });
});

const port = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => console.log(`Server listening on ${port}`));
}

export default app;