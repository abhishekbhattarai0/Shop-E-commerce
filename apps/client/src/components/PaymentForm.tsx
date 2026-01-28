import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PaymentFormInputs, PaymentFormSchema } from "@/types";
import {  ShoppingCart } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const PaymentForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentFormInputs>({
    resolver: zodResolver(PaymentFormSchema),
  });
  const router = useRouter();
  const handlePaymentForm: SubmitHandler<PaymentFormInputs> = (data) => {
   
  }
  return (
    <form className="flex flex-col gap-4"
    onSubmit={handleSubmit(handlePaymentForm)}
    >
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-500" htmlFor="cardHlder">
          Name on card
        </label>
        <input
          type="text"
          className="border-b border-gray-200 outline-none text-sm py-2 "
          id="cardName"
          placeholder="John Doe"
          {...register("cardHolder")}
        />
        {errors.cardHolder && (
          <p className="text-sm text-red-500">{errors.cardHolder.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-500" htmlFor="cardNumber">
          Card Number
        </label>
        <input
          type="string"
          className="border-b border-gray-200 outline-none text-sm py-2 "
          id="cardNumber"
          placeholder="1234 5678 9123 4567"
          {...register("cardNumber")}
        />
        {errors.cardNumber && (
          <p className="text-sm text-red-500">{errors.cardNumber.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-500" htmlFor="expirationDate">
          Expiration Date
        </label>
        <input
          type="text"
          className="border-b border-gray-200 outline-none text-sm py-2 "
          id="expirationDate"
          placeholder="MM/YY"
          {...register("expirationDate")}
        />
        {errors.expirationDate && (
          <p className="text-sm text-red-500">{errors.expirationDate.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-500" htmlFor="cvv">
          CVV
        </label>
        <input
          type="text"
          className="border-b border-gray-200 outline-none text-sm py-2 "
          id="cvv"
          placeholder="123 "
          {...register("cvv")}
        />
        {errors.cvv && (
          <p className="text-sm text-red-500">{errors.cvv.message}</p>
        )}
      </div>
      <div className="flex items-center gap-2 mt-4">
        <Image src="/klarna.png" alt="Klarna" width={50} height={25} className="rounded-md" />
        <Image src="/cards.png" alt="Cards" width={50} height={25} className="rounded-md" />
        <Image src="/stripe.png" alt="Stripe" width={50} height={25} className="rounded-md" />

        </div>
     
      <button
        type="submit"
        className="w-full bg-gray-800 hover:bg-gray-900 transition-all duration-300 text-white p-2 rounded-lg cursor-pointer flex items-center justify-center gap-2"
      >
        Checkout
        <ShoppingCart className="w-4 h-4" />
      </button>
    </form>
  );
};

export default PaymentForm;
