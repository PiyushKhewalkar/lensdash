import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db';

import { authContext } from './middleware/auth.middleware';
import storeRouter from './routes/store.routes';
import orderRouter from './routes/order.routes';
import customerRouter from './routes/customer.routes';

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app: Express = express();

// Body parser
app.use(express.json());

// Public routes
app.use('/api/stores', storeRouter);

// Auth Context Middleware (Protects all routes below)
app.use(authContext);

// Protected routers
app.use('/api/orders', orderRouter);
app.use('/api/customers', customerRouter);

// Basic Route
app.get('/', (req: Request, res: Response) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});