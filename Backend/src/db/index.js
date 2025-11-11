import mongoose from 'mongoose'
import {DB_NAME} from '../../constants.js'

const connectDB= async ()=>{
    try{
        const connectionInstance=
        await mongoose.connect(`${process.env.MONGO_DB_URL}/${DB_NAME}`)
        console.log(`mongodb connected successfully running at port ${connectionInstance.connection.host}`)

    }
    catch(Error)
    {
        console.log("MongoDb connection failed",Error)
        process.exit(1)
    }
}

export default connectDB