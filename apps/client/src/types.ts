import {z} from "zod";

export type ProductType ={
    id:string | number;
    name:string;
    shortDescription:string;
    description:string;
    price:number;
    sizes:string[];
    colors:string[];
    images: Record<string, string>;
}

export type ProductsType = ProductType[];

export type CardItemType = ProductType & {
    quantity:number;
    selectedSize:string;
    selectedColor:string;
}
export type CartItemsType = CardItemType[];

export const shippingFormSchema = z.object({
    name:z.string().min(2, "Name is required"),
    email:z.email().min(5, "Email is required"),
    address:z.string().min(5, "Address is required"),
    city:z.string().min(2, "City is required"),
    phone:z.string().min(7,"Phone number must be beteen 7 and 10 digits!")
    .max(10,"Phone number must be beteen 7 and 10 digits!")
    .regex(/^\d+$/,"Phone number must contain only digits")
})

export type shippingFormInputs = z.infer<typeof shippingFormSchema>;


export const PaymentFormSchema = z.object({
cardNumber:z.string().min(16,"Card number must be 16 digits")
.max(16,"Card number must be 16 digits"),
cardHolder:z.string().min(2,"Card holder is required!"),
expirationDate:z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/,"Expiration date must be in MM/YY format"),
cvv:z.string().min(3,"CVV is required")
})

export type PaymentFormInputs = z.infer<typeof PaymentFormSchema>;

export type CartStoreStateType = {
    cart:CartItemsType,
    hasHydrated:boolean
}

export type CartStoreActionType = {
    addToCart : (product: CardItemType) => void
    removeFromCart : (product: CardItemType) => void
    clearCart : () => void

}