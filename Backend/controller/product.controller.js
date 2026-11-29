import Product from "../model/product.model.js";


export const getproduct=async(req,res)=>{
    try {
        const product=await Product.find().sort({createdAt:-1})
        res.status(200).json({message:"product fetched successfully",
            product})
    } catch (error) {
        console.log("Error to fetch data",error.message);
        res.status(500).json({message:"Internal server error"})
    }
}

export const addProduct=async (req,res)=>{
    try {
        const {name,price,image}=req.body
        const product=await Product.create({name:name,price:price,image:image})
        if(!product.name || !product.price || !product.image) return res.status(400).json({success:false,message:"plese provide all feild"})
        res.status(201).json({success:true,data:product})
    } catch (error) {
        console.log("Error to create",error.message);
        res.status(500).json({message:"Error occur to creating",error})
    }
}

export const updateProduct=async (req,res)=>{
    try {
        const {id}=req.params
        const {name,price,image}=req.body
        const product=await Product.findByIdAndUpdate(id,{name:name,price:price,image:image},{returnDocument:"after"})
        if(!product){
            return res.status(404).json({success:false,message:"product not found"})
        }
        res.status(201).json({success:true,message:"Update successfully",data:product})
    } catch (error) {
        console.log("Error in updating",error.message);
        res.status(500).json({success:false,message:"Internal server error"
        })
    }
}
export const deleteProduct=async(req,res)=>{
    try {
        const {id}=req.params
        const product=await Product.findByIdAndDelete(id)
        if(!product){
            return res.status(404).json({success:false,message:"product not found"})
        }
        res.status(200).json({success:true,message:"product remove successfully"})
    } catch (error) {
        console.log("Error in deleting Product",error.message);
        res.status(500).json({success:false,message:"Error occur in deleting product"})
        
    }
}
export const getProductByid=async(req,res)=>{
    try {
        const {id}=req.params
        const product=await Product.findById(id)
        if(!product){
            return res.status(404).json({message:"product not found with this id"})
        }
        res.status(200).json({message:"product fetched successfully",product})
    } catch (error) {
        console.log("Error to fetch data",error.message);
        res.status(500).json({message:"Internal server error"})
    }
}
