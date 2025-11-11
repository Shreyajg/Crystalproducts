import connectDB from "./src/db/index.js";
import dotenv from 'dotenv';
import { app } from "./app.js";
dotenv.config({
    path:'./.env'
})

connectDB().then(()=>{
    app.listen(process.env.PORT||8000,()=>{
        console.log(`sucess! running at port ${process.env.PORT}`)
    })
}).catch((error)=>{
    console.log("MongoDB connection failed (connected but cant communicate!")
})