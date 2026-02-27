import { type CartItem } from "../components/AllCards";

export interface functionState {
  addTocart: (item: CartItem) => void;
  cartZust: CartItem[];
  deleteItem: (id: number) => void;
  filterdata:{category:string ,  stock:boolean | null};
  setFilterData: (data:{category:string , stock:boolean|null})=> void;
  Zustvalue:number,
  // setZustvalue : (value:number)=> void
  minValue:number;
  maxValue:number;
  increment : ()=> void;
  decrement : ()=> void;
}