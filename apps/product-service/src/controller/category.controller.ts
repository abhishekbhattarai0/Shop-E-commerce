import { prisma } from "@repo/products-db";
import { Request, Response } from "express";

export const createCategory = async (req: Request, res: Response) => {
    const category = await prisma.category.create({data:{
        name:req.body.name,
        slug:req.body.slug,
    }})
    return res.status(201).json(category)
};
export const updateCategory = async (req: Request, res: Response) => {};
export const deleteCategory = async (req: Request, res: Response) => {};
export const getCategories = async (req: Request, res: Response) => {};
