import { Router } from "express";
import { createProduct, deleteProduct, getProduct, getProducts, updateProduct } from "../controller/product.controller";

 

 const router:Router =Router()

 router.get("/test",(req,res)=>{
    res.json({message:"wrks!"})
 })

 router.post("/",createProduct)
 router.patch("/:id",updateProduct)
 router.put("/:id",deleteProduct)
 router.get("/",getProducts)
 router.get("/:id",getProduct)

 export default router;
 