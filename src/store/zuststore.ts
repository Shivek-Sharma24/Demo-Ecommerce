import { create } from "zustand";
import { type functionState } from "./interfaces";
import type { CartItem } from "../components/AllCards";

export const useZustStore = create<functionState>((set) => ({
  cartZust: [],
  Zustvalue:0,
  minValue:100,
  maxValue:2000,
  addTocart: (item: CartItem) =>
    set((state) =>
      state.cartZust.some((cartitem) => cartitem.id === item.id)
        ? state
        : { cartZust: [...state.cartZust, item] },
    ),
  deleteItem: (id:number)=> set((state)=> ({cartZust:state.cartZust.filter((item)=> item.id !== id)})),
  filterdata:{
    category:"All",
    stock:null   
  },
  setFilterData:(data:{category:string, stock:boolean | null})=> set((state)=> ({...state , filterdata:data})),
//   setZustvalue:(value:number)=> set((state)=> ({...state , Zustvalue:value})),
increment :()=>{
    set((state)=> ({Zustvalue:Math.min(state.Zustvalue + 100, state.maxValue)}))
    },
decrement :()=>{
    set((state)=> ({Zustvalue:Math.max(state.Zustvalue - 100, state.minValue)}))
    }

}));
