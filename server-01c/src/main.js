import express from 'express'
import productRoute from './routes/productRoute.js';
import dbConfig from './config/dbConfig.js';
import dotenv from 'dotenv';
import authRoute from './routes/authRoutes.js';
import limiter from './middewares/rateLimitingMiddleware.js';
// import salaryLogic from './middewares/authMiddleware.js';
const app = express();

dotenv.config();

dbConfig();

app.use(express.json());
// app.use(salaryLogic);  // App level middleware
app.use(limiter);

app.use(productRoute);
app.use(authRoute, limiter);


app.listen(process.env.PORT, () => {
    console.log("Server is running...");
});