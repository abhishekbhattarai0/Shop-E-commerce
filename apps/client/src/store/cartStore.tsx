import { CartStoreActionType, CartStoreStateType } from "@/types";
import {create} from "zustand";
import {createJSONStorage, persist} from "zustand/middleware";

export const useCartStore = create<CartStoreStateType & CartStoreActionType>()(
    persist((set) => ({
    cart:[],
    hasHydrated:false,
    addToCart:(product) =>  set((state)=>{
        const existingProduct = state.cart.findIndex( p => p.id === product.id &&
        p.selectedColor === product.selectedColor &&
        p.selectedSize === product.selectedSize
        );
        if(existingProduct !== -1){
         const updatedCart = [...state.cart];
         updatedCart[existingProduct].quantity += product.quantity || 1;
         return {cart:updatedCart};
        }
        return {
            cart:[...state.cart,{
                ...product,
                quantity:product.quantity || 1,
                selectedColor:product.selectedColor ,
                selectedSize:product.selectedSize
            }]
        }
    }),
    removeFromCart :(product) =>  set((state)=>({
        cart:state.cart.filter(p => !(
            p.id === product.id &&
            p.selectedColor === product.selectedColor &&
            p.selectedSize === product.selectedSize
        ))
    })),
    clearCart: () =>  set ({cart:[]}
    )

}),{
    name:"cart",
    storage:createJSONStorage(() => localStorage),
    onRehydrateStorage: () => (state) => {
          if (state) {
    state.hasHydrated = true;
  }
    }
})
)