import express, { application } from 'express'
import dotenv from 'dotenv'
import {connectDB} from './config/db.js'
import Product from './model/product.model.js'
import { productroute } from './routes/product.routes.js'
import path from 'path'



dotenv.config()
const PORT=process.env.PORT
const app=express()
const __dirname =path.resolve();
app.use(express.json())



app.use('/api/product',productroute)

if(process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname,"/Frontend/dist")))
    app.get("{*splat}",(req,res)=>{
        res.sendFile(path.resolve(__dirname,"Frontend","dist","index.html"))
    })
}


app.listen(PORT,()=>{
    connectDB()
    console.log(`Server is running on PORT ${PORT}`);
})
