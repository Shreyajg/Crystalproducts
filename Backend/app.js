import cors from 'cors'
import express from 'express';
import cookieParser from 'cookie-parser';
const app=express();

app.use(cors(
    {
        origin:process.env.ORIGIN,
        credentials:true
    }
))

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))
app.use(express.static("public"))
app.use(cookieParser())

import productRouter  from './src/routes/product.routes.js';
app.use("/api/v1/home",productRouter)
export {app}