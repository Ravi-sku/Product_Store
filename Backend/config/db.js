import mongoose from "mongoose";
import dns from 'dns'

dns.setServers([
    '1.1.1.1'
])
export const connectDB=async ()=>{
    try {
        const connection= await mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDB Connected");
        
    } catch (error) {
        console.error(`error: ${error.message}`)
        process.exit(1)
    }
}