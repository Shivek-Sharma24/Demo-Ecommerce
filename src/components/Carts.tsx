import React from 'react'
import Cart from './Cart'
import { useZustStore } from '../store/zuststore'
// import { useCounter } from '../context/useCounter'

function Carts() {
  // const {cart , setcart} = useCounter()
  const {cartZust , deleteItem} = useZustStore()
  // function deleteCart(id : number):void{
  //   setcart((prev)=> prev.filter((item)=> item.id !== id))
  //   console.log(id)
  // }
  // console.log(cart)
  return (
    <div>
      <div className="all-cards mt-3">
        {cartZust.length>0 ?cartZust.map((product)=>{
          return <Cart
          id={product.id}
          key={product.id}
          name={product.name}
          price={product.price}
          img={product.img}
          deleteCart={deleteItem}
          />
        }): <h2 className='text-white'>Cart is Empty.</h2>}
      </div>
    </div>
  )
}

export default React.memo(Carts)
