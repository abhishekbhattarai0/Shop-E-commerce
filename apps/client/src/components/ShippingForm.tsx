import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { shippingFormInputs, shippingFormSchema } from "@/types";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

const ShippingForm = ({setShippingForm}:{setShippingForm:(data:shippingFormInputs)=> void}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<shippingFormInputs>({
    resolver: zodResolver(shippingFormSchema),
  });
  const router = useRouter();
  const handleShippingForm: SubmitHandler<shippingFormInputs> = (data) => {
    setShippingForm(data);
    router.push("/cart/?step=3");
  }
  return (
    <form className="flex flex-col gap-4"
    onSubmit={handleSubmit(handleShippingForm)}
    >
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-500" htmlFor="name">
          Name
        </label>
        <input
          type="text"
          className="border-b border-gray-200 outline-none text-sm py-2 "
          id="name"
          placeholder="John Doe"
          {...register("name")}
        />
        {errors.name && (
          <p className="text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-500" htmlFor="email">
          Email
        </label>
        <input
          type="text"
          className="border-b border-gray-200 outline-none text-sm py-2 "
          id="email"
          placeholder="johndoe@gmail.com"
          {...register("email")}
        />
        {errors.email && (
          <p className="text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-500" htmlFor="phone">
          Phone
        </label>
        <input
          type="text"
          className="border-b border-gray-200 outline-none text-sm py-2 "
          id="phone"
          placeholder="9812365547"
          {...register("phone")}
        />
        {errors.phone && (
          <p className="text-sm text-red-500">{errors.phone.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-500" htmlFor="address">
          Address
        </label>
        <input
          type="text"
          className="border-b border-gray-200 outline-none text-sm py-2 "
          id="address"
          placeholder="123 Main Street"
          {...register("address")}
        />
        {errors.address && (
          <p className="text-sm text-red-500">{errors.address.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-500" htmlFor="city">
          City
        </label>
        <input
          type="text"
          className="border-b border-gray-200 outline-none text-sm py-2 "
          id="city"
          placeholder="New York"
          {...register("city")}
        />
        {errors.city && (
          <p className="text-sm text-red-500">{errors.city.message}</p>
        )}
      </div>
      <button
        type="submit"
        className="w-full bg-gray-800 hover:bg-gray-900 transition-all duration-300 text-white p-2 rounded-lg cursor-pointer flex items-center justify-center gap-2"
      >
        Continue
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
};

export default ShippingForm;
