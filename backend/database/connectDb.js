import mongoose from "mongoose";

const connectDb = async()=>{
    try {
        const DB_URL = process.env.MONGO_DB
       await mongoose.connect(DB_URL)
       console.log("DB Connected")
    } catch (error) {
        console.log("DB error")
    }
}
export default connectDb