// import { useCounter } from "../context/useCounter";
import React from "react";
import { useMemo } from "react";
import { useZustStore } from "../store/zuststore";

type props = {
  id:number
  name: string;
  price: number;
  img: string;
};


const SingleCard = ({ name, price, img , id }: props) => {
  // const {cart } = useCounter()
  const {addTocart} = useZustStore();
  const cartZust = useZustStore((state)=> state.cartZust)
  const inCart = useMemo(()=> {
    return cartZust.some((item)=> item.id === id)
  }, [cartZust , id])
 
  return (
    <>
      <section className="single-card">
        <div className="card text-black">
          <img src={img} className="card-img-top" alt="Apple Computer" />
          <div className="card-body">
            <div className="text-center">
              <h5 className="card-title">{name}</h5>
            </div>
            <div>
              <div className="d-flex">
                <span className="fs-3">Price :- </span>
                <span className="fw-bolder ms-2 fs-3"><span className="text-muted me-1">$</span>{price}</span>
              </div>
              <button className={`btn ${!inCart ? "btn-success":"btn-warning"} text-center m-2`} onClick={()=> addTocart({id , name , price , img})}>
               {!inCart?"Add to cart" : "Added"}
              </button>
            </div>
          </div>
        </div>
      </section>
    
    </>
  );
};

export default React.memo(SingleCard);
