import express from 'express'
import productRoute from './routes/productRoute.js';
import dbConfig from './config/dbConfig.js';
import dotenv from 'dotenv';
const app = express();

dotenv.config();

dbConfig();

app.use(express.json());

app.use(productRoute);


app.listen(process.env.PORT, () => {
    console.log("Server is running...");
});