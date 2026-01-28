"use client";

import { useCartStore } from "@/store/cartStore";
import { ProductType } from "@/types";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "react-toastify";

const ProductInteraction = ({
  product,
  selectedColor,
  selectedSize,
}: {
  product: ProductType;
  selectedColor: string;
  selectedSize: string;
}) => {
  const [quantity, setQuantity] = useState(1);
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const {addToCart} = useCartStore();
  const handleTypeChange = (type: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(type, value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };
  const handleQuantityChange = (type: "increment" | "decrement") => {
    setQuantity((prev) => {
      if (type === "increment") return prev + 1;
      if (type === "decrement") return Math.max(1, prev - 1);
      return prev;
    });
  };
  const handleAddToCart = ()=>{
    addToCart({
        ...product,
        quantity,
        selectedColor,
        selectedSize
    })
    toast.success("Added successfully")
  }
  return (
    <div className="flex flex-col gap-4 mt-4">
      {/* SIZE */}
      <div className="flex flex-col gap-2 text-sm">
        <span className="text-gray-500">Size</span>
        <div className="flex items-center gap-2">
          {product.sizes.map((size) => (
            <div
              className={`border-1 cursor-pointer p-[2px]
                ${selectedSize === size ? "border-gray-600" : "border-gray-300"}`}
              key={size}
              onClick={() => handleTypeChange("size", size)}
            >
              <div
                className={`w-6 h-6 text-center flex items-center justify-center ${selectedSize === size ? "bg-black text-white" : "bg-white text-black"}`}
              >
                {size.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* CoLoR */}
      <div className="flex flex-col gap-2 text-sm">
        <span className="text-gray-500">Colors</span>
        <div className="flex items-center gap-2">
          {product.colors.map((color) => (
            <div
              className={`border-1 cursor-pointer p-[2px]
                ${selectedColor === color ? "border-gray-300" : "border-white"}`}
              key={color}
              onClick={() => handleTypeChange("color", color)}
            >
              <div className="w-6 h-6" style={{ backgroundColor: color }} />
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-gray-500">Quantity</span>
        <div className="flex gap-4 items-center">
          <button
            className=" border-1 border-gray-500 p-1 shadow-md  "
            onClick={() => handleQuantityChange("decrement")}
          >
            <Minus className="w-4 h-4" />
          </button>
          <span>{quantity}</span>
          <button
            className="ring-1 ring-gray-500 p-1 shadow-md  "
            onClick={() => handleQuantityChange("increment")}
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <button className="bg-gray-800 text-white px-4 py-2 rounded-md shadow-lg flex items-center justify-center gap-2 cursor-pointer text-sm font-medium"
        onClick={handleAddToCart}
        >
          <Plus className="w-4 h-4" />
          Add to cart
        </button>
        <button className="ring-1 ring-gray-400 text-gray-800ite px-4 py-2 rounded-md shadow-lg flex items-center justify-center gap-2 cursor-pointer text-sm font-medium">
          <ShoppingCart className="w-4 h-4" />
          Buy this item
        </button>
      </div>
    </div>
  );
};

export default ProductInteraction;
