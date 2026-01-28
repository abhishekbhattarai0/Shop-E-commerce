import { Router } from "express";
import { createCategory } from "../controller/category.controller";

 

 const router:Router =Router()

//  router.get("test",(req,res)=>{
//     res.json({message:"wrks!"})
//  })

router.post("/",createCategory);

 export default router;
 