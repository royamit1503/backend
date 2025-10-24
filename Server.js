import express from 'express';
import dotenv from 'dotenv';
import ConnectDB from './config/DB.js';
import mongoose from 'mongoose';
import userData from './models/userDataModels.js';
import router from './routes/userRoutes.js';
import cors from 'cors';

dotenv.config();
const app = express();

app.use(cors());

app.use(express.json());
ConnectDB();

app.use('/user', router)


app.listen(process.env.PORT || 3000, () => {
  console.log('Server is running...');
});