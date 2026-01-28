"use client";

import PaymentForm from "@/components/PaymentForm";
import ShippingForm from "@/components/ShippingForm";
import { useCartStore } from "@/store/cartStore";
import { CartItemsType, shippingFormInputs } from "@/types";
import { ArrowRight, Trash2 } from "lucide-react";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";

const steps = [
  {
    id: 1,
    title: "Shopping Cart",
  },
  {
    id: 2,
    title: "Shipping Address",
  },
  {
    id: 3,
    title: "Payment Method",
  },
];
// TEMPRARY
// const cartItems: CartItemsType = [
//   {
//     id: 1,
//     name: "Adidas CoreFit T-Shirt",
//     shortDescription:
//       "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//     description:
//       "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//     price: 39.9,
//     sizes: ["s", "m", "l", "xl", "xxl"],
//     colors: ["gray", "purple", "green"],
//     images: {
//       gray: "/products/1g.png",
//       purple: "/products/1p.png",
//       green: "/products/1gr.png",
//     },
//     quantity: 2,
//     selectedSize: "m",
//     selectedColor: "gray",
//   },

//   {
//     id: 2,
//     name: "Puma Ultra Warm Zip",
//     shortDescription:
//       "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//     description:
//       "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//     price: 59.9,
//     sizes: ["s", "m", "l", "xl"],
//     colors: ["gray", "green"],
//     images: { gray: "/products/2g.png", green: "/products/2gr.png" },
//     quantity: 2,
//     selectedSize: "m",
//     selectedColor: "gray",
//   },
//   {
//     id: 7,
//     name: "Nike Ultraboost Pulse ",
//     shortDescription:
//       "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//     description:
//       "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
//     price: 69.9,
//     sizes: ["40", "42", "43"],
//     colors: ["gray", "pink"],
//     images: { gray: "/products/7g.png", pink: "/products/7p.png" },
//     quantity: 2,
//     selectedSize: "m",
//     selectedColor: "gray",
//   },
// ];
const Cartpage = () => {
  const [shippingForm, setShippingForm] = useState<shippingFormInputs>();
  const SearchParams = useSearchParams();
  const router = useRouter();
  const activeStep = parseInt(SearchParams.get("step") || "1");
  const {cart,removeFromCart} = useCartStore();
  // console.log("Cart added",cart);

  
  return (
    <div className="flex flex-col gap-8 justify-between items-center mt-12 ">
      <h1 className="text-xl font-medium">Your Shopping Cart</h1>
      <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ">
        {steps.map((step) => (
          <div
            key={step.id}
            className={`flex   justify-center items-center gap-2 border-b-2 border-gray-300 pb-4 ${step.id === activeStep ? "border-gray-800" : "border-gray-200"}`}
          >
            <div
              className={`w-6 h-6 p-2 rounded-full text-white flex items-center justify-center ${step.id === activeStep ? "bg-gray-800" : "bg-gray-200"}`}
            >
              {step.id}
            </div>
            <span
              className={`text-sm font-medium ${step.id === activeStep ? "text-gray-800" : "text-gray-400"}`}
            >
              {step.title}
            </span>
          </div>
        ))}
      </div>
      <div className="w-full flex flex-col lg:flex-row gap-16">
        <div className="w-full lg:w-7/12 flex flex-col border border-gray-100 gap-8 shadow-sm p-4 ">
          {activeStep === 1 ? (
            cart.map((item) => (
              <div
                key={item.id+item.selectedColor+item.selectedSize}
                className="flex items-center justify-between gap-6"
              >
                <div className="relative w-32 h-32 bg-gray-50 rounded-lg overflow-hidden">
                  <Image
                    src={item.images?.[item.selectedColor] || ""}
                    alt={item.name}
                    fill
                    className="object-contain"
                  />
                </div>

                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      Quantity: {item.quantity}
                    </p>
                    <p className="text-sm text-gray-500">
                      Size: {item.selectedSize}
                    </p>
                    <p className="text-sm text-gray-500">
                      Color: {item.selectedColor}
                    </p>
                  </div>

                  <p className="font-medium">${item.price.toFixed(2)}</p>
                </div>

                <button className="w-8 h-8 rounded-full bg-red-100 hover:bg-red-200 transition-all duration-300 text-red-400 flex items-center justify-center"
                onClick={() => removeFromCart(item)}
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))
          ) : activeStep === 2 ? (
            <ShippingForm setShippingForm={setShippingForm} />
          ) : activeStep === 3 && shippingForm ? (
            <PaymentForm />
          ) : (
            <p className="text-sm text-gray-500">
              Please fill shipping form to continue
            </p>
          )}
        </div>
        <div className="w-full lg:w-5/12 flex border shadow-sm border-gray-100 flex-col gap-8 p-4 h-max">
          <h2 className="font-semibold">Card Details</h2>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center  ">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">
                $
                {cart.reduce(
                  (acc, item) => acc + item.price * item.quantity,
                  0,
                ).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between items-center  ">
              <span className="text-gray-600">Discount(10%)</span>
              <span className="font-medium text-red-500">-$10</span>
            </div>
            <div className="flex justify-between items-center  ">
              <span className="text-gray-600">Shipping Fee</span>
              <span className="font-medium">$10</span>
            </div>
            <hr className="border-gray-200 my-4" />
            <div className="flex justify-between items-center  ">
              <span className="text-gray-800 font-semibold">Total</span>
              <span className="font-medium">$
                {cart.reduce(
                  (acc, item) => acc + item.price * item.quantity,
                  0,
                ).toFixed(2)}
              </span>
            </div>
            {activeStep === 1 && (
              <button
                className="bg-gray-800 text-white rounded-md font-medium hover:bg-gray-700 transition-colors flex justify-center items-center gap-2 w-full py-3 "
                onClick={() => router.push("/cart/?step=2", { scroll: false })}
              >
                Continue
                <ArrowRight className=" w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cartpage;
