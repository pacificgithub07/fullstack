import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import router from './src/routes/user.routes.js';
import connectDB from './src/config/db.js';

dotenv.config();

connectDB()

const app = express();
const port = process.env.PORT || 5000 ;

app.use(express.json())
app.use(express.urlencoded({extended:false}));

app.use(cors({origin:'http://localhost:3000'})) ;

app.use('/api/user' , router) ;

app.get('/', (req,res)=>res.send('API is running.....')) ;

app.listen(port,()=> console.log(`server is running on ${port}`));
