"use client";

import { useCartStore } from "@/store/cartStore";
import { ProductType } from "@/types";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "react-toastify";

const ProductCard = ({ product }: { product: ProductType }) => {
  const [productTypes, setProductTypes] = useState({
    color: product.colors[0],
    size: product.sizes[0],
  });
  const handleProductType = ({
    type,
    value,
  }: {
    type: "size" | "color";
    value: string;
  }) => {
    setProductTypes(
      (prev) => ({
        ...prev,
        [type]: value,
      }),
    );
  };
  const { addToCart } = useCartStore();
  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity:1,
      selectedColor: productTypes.color,
      selectedSize: productTypes.size
    });
    toast.success("Product added to cart!");
  };  
  // console.log("product", product);
  
  return (
    <div className="shadow-lg rounded-lg overflow-hidden">
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-[2/3]  ">
          <Image
            fill
            className="object-cover hover:scale-105 transition-all duration-300"
            src={product.images[productTypes.color]}
            alt={product.name}
          />
        </div>
      </Link>
      <div className="flex flex-col gap-4 p-2">
        <h1 className="font-medium">{product.name}</h1>
        <p className="text-sm text-gray-500">{product.description}</p>
        {/*PRoDUCT TYPES */}
        <div className="flex items-center gap-4 text-xs">
          {/* SIZES */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-500">Sizes</span>
            <select
              name="size"
              id="size"
              className="ring ring-gray-300 rounded-md px-2 py-1"
              onChange={(e) =>
                handleProductType({ type: "size", value: e.target.value })
              }
            >
              {product.sizes.map((size) => (
                <option key={size} value={size}>
                  {size.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
          {/* CLRS */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-500">Colors</span>
            <div className="flex items-center gap-2">
              {product.colors.map((color) => (
                <div className={`cursor-pointer border-1 rounded-full p-[1.4px] ${productTypes.color === color ? "border-gray-400" : "border-gray-200"}`} key={color}>
                  <div
                    className="w-4 h-4 rounded-full "
                    style={{ backgroundColor: color }}
                    onClick={() =>
                      handleProductType({ type: "color", value: color })
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between ">
          {/* PRICE */}
          <p className="font-medium">${product.price.toFixed(2)}</p>
          <button className="ring ring-gray-200 rounded-md shadow-lg px-2 py-1 hover:bg-gray-800 hover:text-white transition-colors duration-200 flex items-center gap-2"
            onClick={handleAddToCart}
          
          >
            <ShoppingCart className="h-4 w-4" 
            />
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
