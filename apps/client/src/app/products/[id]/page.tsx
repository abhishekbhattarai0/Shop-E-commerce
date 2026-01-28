import ProductInteraction from "@/components/ProductInteraction";
import { ProductType } from "@/types";
import Image from "next/image";
import React from "react";
// const product: ProductType = {
//   id: 7,
//   name: "Nike Ultraboost Pulse ",
//   shortDescription:
//     "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//   description:
//     "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//   price: 69.9,
//   sizes: ["40", "42", "43"],
//   colors: ["gray", "pink"],
//   images: { gray: "/products/7g.png", pink: "/products/7p.png" },
// };
import { products } from "@/components/ProductList";
import { notFound } from "next/navigation";

export const generateMetadata = async ({params}:{params:{id:string}})=>{
  const product = products.find(p => p.id === Number(params.id));
  if(!product) return {};
return {
  title:product.name,
  description: product.description
}
}
const page = async ({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { color?: string; size?: string };
}) => {
  const product =  products.find((p)=>  p.id === Number(params.id) )
  if (!product) {
    notFound(); // 404 page
  }
  const {size,color} =  searchParams;
  const selectedColor = (color  || product.colors[0]);
  const selectedSize = (size || product.sizes[0]);

  return <div className="flex flex-col gap-4 lg:flex-row md:gap-12 mt-12" >
    {/* IMAGE */}
    <div className="w-full  lg:w-5/12 relative aspect-[2/3] ">
    <Image src={product.images[selectedColor]}
    alt={product.name}
    fill
    className="object-cover rounded-md"
    />
    </div>
    {/* DETAILS */}
    <div className="w-full lg:w-7/12 flex flex-col gap-4">
    <h1 className="text-2xl font-medium">{product.name}</h1>
    <p className="text-gray-500">{product.description}</p>
    <h2 className="text-2xl font-semibold">${product.price.toFixed(2)}</h2>
    <ProductInteraction  product={product}
    selectedColor={selectedColor}
    selectedSize={selectedSize}
    />
    {/* CARD INF */}
    <div className="flex items-center gap-2 mt-4">
       <Image src="/klarna.png" alt="Klarna" width={50} height={25} className="rounded-md" />
              <Image src="/cards.png" alt="Cards" width={50} height={25} className="rounded-md" />
              <Image src="/stripe.png" alt="Stripe" width={50} height={25} className="rounded-md" />
    </div>
    <p className="text-gray-500 text-xs">
      By clicking Pay Now you agree to our { " "}
      <span className="underline hover:text-black">Terms & Conditions</span> {" "}
    and  <span className="underline hover:text-black">Pivacy Policy</span>
    .You authorize us to change your selected payment method for the total amount shown.All sales are subject to our return and {" "}
    <span className="underline hover:text-black">Refund Policies</span>

    </p>
    </div>

  </div>
};

export default page;
