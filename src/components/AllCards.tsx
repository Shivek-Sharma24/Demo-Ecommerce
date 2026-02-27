import React, {  } from "react";
import "../App.css";
import SingleCard from "./SingleCard";
// import { useCounter } from "../context/useCounter";
import { array } from "./feature";
import { useMemo } from "react";
import { useZustStore } from "../store/zuststore";

export type CartItem = {
  id: number;
  name: string;
  price: number;
  img: string;
};
function AllCards() {
  // const {value } = useCounter()
  const products = array.products
  const {filterdata , Zustvalue } = useZustStore()
  

const filteredItems = useMemo(() => {
  return products.filter((item) => {
    // Price filter
    const priceMatch = item.price >= Zustvalue;

    // Category filter
    const categoryMatch =
      filterdata.category === "All" || item.category === filterdata.category;

    // Stock filter
    const stockMatch =
      !filterdata.stock || item.stock === true;

    return priceMatch && categoryMatch && stockMatch;
  });
}, [products, Zustvalue, filterdata.category, filterdata.stock]);
  

  return (
    <div className="all-cards">
      {filteredItems.map((product) => (
        <SingleCard
          key={product.id}
          name={product.name}
          img={product.img}
          price={product.price}
          id={product.id}
         
        />
      ))}
    </div>
  );
}

export default React.memo(AllCards);
