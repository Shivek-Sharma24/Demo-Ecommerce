import React, { createContext } from "react";
import {type  input } from "./Provider";
import type { CartItem } from "../components/AllCards";

export type CounterContextType = {
  value: number;
  increment: () => void;
  decrement: () => void;
  handleCategoryChange:(e: React.ChangeEvent<HTMLSelectElement>)=>void;
  handleStockChange:(e: React.ChangeEvent<HTMLInputElement>)=>void;
  MIN: number;
  MAX: number;
  inputs:input;
  addtoCart : (product : CartItem)=> void;
  cart : CartItem[]
  setcart:React.Dispatch<React.SetStateAction<CartItem[]>> 
};

export const defaultCounterContext: CounterContextType = {
  value: 0,

  increment: () => {
    console.warn("increment called outside CounterProvider");
  },

  decrement: () => {
    console.warn("decrement called outside CounterProvider");
  },

  handleCategoryChange: () => {
    console.warn("handleCategoryChange called outside CounterProvider");
  },

  handleStockChange: () => {
    console.warn("handleStockChange called outside CounterProvider");
  },

  MIN: 0,
  MAX: 0,

  inputs: {
    category: "",
    stock: false,
  },

  addtoCart: () => {
    console.warn("addtoCart called outside CounterProvider");
  },

  cart: [],

  setcart: () => {
    console.warn("setcart called outside CounterProvider");
  },
};


export const CounterContext = createContext<CounterContextType>(defaultCounterContext);


