
import { data, useParams } from 'react-router-dom'
import {create} from 'zustand'

export const useProductstore=create((set)=>({
    products:[],
    createProduct:async (newProduct)=>{
        if(!newProduct.name || !newProduct.image || newProduct.price===null){
            return {success:false,message:"please fill in all feild"}
        }
        if(newProduct.price<=0) return {success:false,message:"price more then Zero"}
    const res=await fetch('/api/product/add',{
        method:"POST",
        headers:{
            "content-type":"application/json"
        },
        body:JSON.stringify(newProduct)
    })
    const data=await res.json();
    set((state)=>({products:[...state.products,data.data]}))
    return {success:true , message:"Product created Successfully"}
    },
    fetchproducts:async()=>{
        const res=await fetch('/api/product',{
            method:"GET"
        })
        const data=await res.json()
       set({products:data.product})
       
    },
    deleteproduct: async(pid)=>{
        const res=await fetch(`/api/product/delete/${pid}`,{
            method:"DELETE"
        })
        const data=await res.json()
        console.log(data);
        
        if(!data.success) return {success: false,message:data.message}
        set((state)=>({
            products:state.products.filter((product)=>product._id !== pid )
        })) // state update kar rha hai jisse current product after delete show kar de rha hai

        return {success:true,message:data.message}
    },
    updateProduct: async (pid,updateProduct)=>{
        const res=await fetch(`/api/product/update/${pid}`,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json",
            },
            body:JSON.stringify(updateProduct)
        })
        const data =await res.json();
        if(!data.success) return {success:false ,message:data.message};

        set(state=>({
            products:state.products.map((product)=>(product._id === pid ? data.data : product))
        }))
        return {success:true,message:data.message}
    }
}))