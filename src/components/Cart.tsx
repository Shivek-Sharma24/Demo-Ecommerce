import React from "react";
import "../App.css";

type props ={
  id:number
  name:string,
  img:string,
  price:number
  deleteCart:(id:number)=> void
}

function Cart({name , img , price , deleteCart , id}:props) {
  return (
    <section className="single-card">
         <div className="card p-2">
      <div className="img-div">
        <img
        src={img}
          alt=""
          className="card-img-top"
        />
      </div>
      <div className="text-div">
        <h3>Name :- {name}</h3>
        <h4 className="fw-bold">Price :-<span className="fw-bolder text-muted me-1 ms-1">$</span>{price}</h4>
        <button className="btn btn-danger" onClick={()=> deleteCart(id)}>Remove</button>
      </div>
    </div>
    </section>
   
  );
}

export default React.memo(Cart);
