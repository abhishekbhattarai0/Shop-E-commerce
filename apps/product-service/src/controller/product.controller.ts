import { prisma } from "@repo/products-db";
import { Request, Response } from "express";

export const createProduct = async (req: Request, res: Response) => {

  const product = await prisma.product.create({
    data: {
      name: req.body.name,
      shortDescription: req.body.shortDescription,
      description: req.body.description,
      price: Number(req.body.price),
      sizes: req.body.sizes,
      colors: req.body.colors,
      Images: req.body.images,
      categorySlug: req.body.categorySlug,
    },
  })
  res.status(201).json(product)
};
export const updateProduct = async (req: Request, res: Response) => { };
export const deleteProduct = async (req: Request, res: Response) => { };
export const getProducts = async (req: Request, res: Response) => { };
export const getProduct = async (req: Request, res: Response) => { };