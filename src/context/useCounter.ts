import { useContext } from "react";
import { CounterContext } from "./Appcontext";
export const useCounter = () => {
  const context = useContext(CounterContext);
  return context;
  // if (!context) {
  //   // throw new Error("useCounter must be used within CounterProvider" ,);
  //   console.warn("useCounter used outside CounterProvider")
  // }
};
