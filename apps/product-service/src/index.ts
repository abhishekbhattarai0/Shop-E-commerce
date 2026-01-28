import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import { clerkMiddleware, getAuth } from "@clerk/express";
import { shouldBeUser } from "./middleware/authmiddleware.js";
import ProductRoute from "./route/product.route.js";
import CategoryRoute from "./route/category.route.js";

const app = express();
app.use(
  cors({
    origin: ["http://localhost:3002"],
    credentials: true,
  }),
);
app.use(express.json());
app.use(clerkMiddleware());
app.use("/products", ProductRoute);
app.use("/categories", CategoryRoute);

app.get("/", (req: Request, res: Response) => {
  res.json("Product endpoint works");
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.log(err);
  return res
    .status(err.status || 500)
    .json({ message: err.message || "Internal Server Error" });
});
// app.get("/test",shouldBeUser,(req,res)=>{

//     res.json({message:"Product service authenticated!",
//         userId:req.userId
//     })
// })

app.listen(8000, () => {
  console.log(" Product Running on port", `http://localhost:8000`);
});
