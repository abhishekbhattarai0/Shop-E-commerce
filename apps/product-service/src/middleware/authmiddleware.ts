import { getAuth } from "@clerk/express";
import { NextFunction, Request, Response } from "express";
declare global{
    namespace Express{
        interface Request{
            userId?:string;
        }
    }
}

  export const shouldBeUser = async (req:Request,res:Response,next:NextFunction)=>{
   const auth = getAuth(req)
     const userId = auth.userId
     console.log("Ath",auth);
     
     if(!userId) {
        return  res.json({message:"Nt authintaced."})}
        req.userId=auth.userId;
       return  next()
  }