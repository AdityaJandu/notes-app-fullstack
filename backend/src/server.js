import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './configs/database.js';
import authRoutes from './routes/auth_route.js';
import noteRoutes from './routes/note_route.js';
import authMiddleware from './middlewares/authMiddleware.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// CORS configuration:
// Allow requests from the frontend (running on localhost:3000) to access the backend API
// Do this first before defining routes, so that CORS headers are included in all responses
app.use(cors({
    origin: process.env.PUBLIC_URL || "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
}));


// Middlewares:
app.use(cookieParser());
app.use(express.json());

// Routes:
app.use('/api/auth', authRoutes);

app.use('/api/notes', authMiddleware, noteRoutes);


connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("App is live on PORT: ", PORT);
    });
});