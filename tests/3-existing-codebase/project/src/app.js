import express from 'express';
import { bookings } from './routes/bookings.js';
const app = express();
app.use(bookings);
app.listen(process.env.PORT ?? 3000);
