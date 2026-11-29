import e from "express"
import { addProduct, deleteProduct, getproduct, getProductByid, updateProduct } from "../controller/product.controller.js"


export const productroute=e.Router()

productroute.get('/',getproduct)
productroute.get('/:id',getProductByid)
productroute.post('/add',addProduct)
productroute.delete('/delete/:id',deleteProduct)
productroute.put('/update/:id',updateProduct)
