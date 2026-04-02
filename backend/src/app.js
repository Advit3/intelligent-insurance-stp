import express from 'express';
import cors from 'cors';
import { ApiError } from './utils/ApiError.js';

const app = express();

// ==========================================
// 1. GLOBAL MIDDLEWARES
// ==========================================

// Enable CORS so your React frontend can communicate with this API
app.use(cors({
    origin: process.env.CORS_ORIGIN || '*', // In production, replace '*' with your React app's URL
    credentials: true
}));

// Parse incoming JSON payloads (with a limit to prevent payload-too-large attacks)
app.use(express.json({ limit: "16kb" }));

// Parse URL-encoded data (data sent via standard HTML forms)
app.use(express.urlencoded({ extended: true, limit: "16kb" }));

// Serve static files (like uploaded images/PDFs if you store them locally)
app.use(express.static("public"));


// ==========================================
// 2. ROUTE IMPORTS & MOUNTING
// ==========================================
// (We will create these route files next. They are commented out for now so the server doesn't crash)

// import claimRouter from './routes/claim.routes.js';
// import userRouter from './routes/user.routes.js';

// Standard API versioning (e.g., http://localhost:8000/api/v1/claims)
// app.use("/api/v1/claims", claimRouter);
// app.use("/api/v1/users", userRouter);


// ==========================================
// 3. GLOBAL ERROR HANDLER
// ==========================================
// This MUST be the last middleware. It catches any errors thrown by your asyncHandlers.
app.use((err, req, res, next) => {
    let error = err;

    // If the error isn't already an instance of our custom ApiError, convert it
    if (!(error instanceof ApiError)) {
        // e.g., Mongoose validation errors or general Node errors
        const statusCode = error.statusCode || 500;
        const message = error.message || "Internal Server Error";
        error = new ApiError(statusCode, message, error?.errors || [], err.stack);
    }

    // Format the final JSON response sent to the frontend
    const response = {
        success: error.success,
        statusCode: error.statusCode,
        message: error.message,
        errors: error.errors,
        // Only show the detailed stack trace if we are in development mode
        ...(process.env.NODE_ENV === "development" && { stack: error.stack })
    };

    return res.status(error.statusCode).json(response);
});

export { app };