import { useState } from "react";
import { CounterContext } from "./Appcontext";
import { type CartItem } from "../components/AllCards";
type Props = {
  children: React.ReactNode;
};
export interface input {
category : string;
stock : boolean | null
}


const CounterProvider = ({ children }: Props) => {
  const [value , setvalue] = useState<number>(100)
  const [cart , setcart] = useState<CartItem[]>([])
  
  const [inputs , setinputs] = useState<input>({
    category:"All",
    stock:null
  })
    const MAX = 2000;
    const MIN = 100;
    // increment
    function increment ():void{
    setvalue((prev) => Math.min(prev + 100, MAX));
    }
    // decrement
   function decrement():void{
     setvalue((prev) => Math.max(prev - 100, MIN));
   }
// create functionality for categories .
const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
  setinputs((prev) => ({
    ...prev,
    category: e.target.value,
  }));
};
const handleStockChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setinputs((prev) => ({
    ...prev,
    stock: e.target.checked,
  }));
};

//cart function
function addtoCart(product : CartItem):void{
  setcart((prev)=> {
    const isDuplicate = prev.some((item)=> item.id === product.id)
    if(isDuplicate) return prev;
  
    return [...prev , product]
  })
}


  return (
    <CounterContext.Provider
      value={{ value, increment, decrement, MIN, MAX , handleCategoryChange , handleStockChange,inputs , addtoCart , cart , setcart}}
    >
      {children}
    </CounterContext.Provider>
  );
};

export default CounterProvider;
