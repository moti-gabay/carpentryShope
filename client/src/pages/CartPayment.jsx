import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import PayPalPayment from '../components/PayPalPayment';
import CartList from '../components/CartList';
import ShippingForm from '../forms/ShippingForm';

const CartPayment = () => {
  const {user} = useSelector(store => store.userAuthReducer);
  const {guest} = useSelector(store => store.guestReducer);
  const [shipping, setShipping] = useState(false);
  const [freeShipping, setFreeShipping] = useState();
  const [cart,setCart] = useState([]);
  const [cartLen, setCartlen] = useState(0);
  const [totalPrice, setTotalPrice] = useState();
  const [orderForm, setOrderForm] = useState(null)

  const handleShipping = (event) => {
    setShipping(event.target.checked)
    if (orderForm) {
      setOrderForm(null);
    }
  }

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'auto', 
    })
  },[])

  useEffect(() => {
    let len = 0;
    let price = 0;
    if (user) {
      setCart(user.cart);
      user.cart.forEach(item => {
        len += item.amount
        price += item.price
      })
    } else if (guest) {
      setCart(guest.cart);
      guest.cart.forEach(item => {
        len += item.amount
        price += item.price
      })
    } 
    if (price < 100) {
      setFreeShipping(false)
      if (shipping) {
        price += 25;
      }
    }
    else if (price >= 100) {
      setFreeShipping(true)
    }
    setCartlen(len)
    setTotalPrice(price.toFixed(2))
  },[user,guest, shipping]);
  return (
    <div className='min-h-screen w-[90%] md:w-[80%] mx-auto'>
      <h1 className='text-center text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold pb-1 mt-[5%] mb-[2%]'>My cart ({cartLen})</h1>
      <CartList cart={cart}/> 
        {cart.length > 0 && 
        <div className="mt-[2%]">
          {!freeShipping &&
          <div>
            <p className='font-semibold sm:text-lg mb-[0.5%]'>You Missed {shipping ? (125 - totalPrice).toFixed(2) : (100 - totalPrice).toFixed(2)}$ For Free Delivery</p>
          </div>}
          <div className="flex justify-between gap-1.5 font-semibold sm:text-lg gap-x-5 mb-[2%]">
           <div className='flex gap-x-2'>
            <label>Delivery:</label>
            <input
              onChange={(event) => handleShipping(event)}
              type="checkbox"
              className='checkbox checkbox-success'/>
              {freeShipping ? <label>(Free)</label> : <label>25$</label>}
            </div>
            <h3 className='text-xl sm:text-2xl lg:text-3xl font-semibold'>Total Price: {totalPrice}</h3>
          </div>
          <div className="">
            <ShippingForm shipping={shipping} freeShipping={freeShipping} totalPrice={totalPrice} orderForm={orderForm} setOrderForm={setOrderForm}/>
          </div> 
          {orderForm && 
          <div className="bg-slate-50 rounded-md shadow-md inline-block p-6">
            <h4 className='text-xl font-semibold'>{shipping ? "Address" : ""} Details:</h4>
            <p><span className='font-semibold'>Name:</span> {orderForm.name}</p>
            <p><span className='font-semibold'>Email:</span> {orderForm.email}</p>
            <p><span className='font-semibold'>Phone:</span> {orderForm.phone}</p>
            <p>
              {orderForm.city && <span className='font-semibold'>"Address:"</span>}
              {orderForm.city} {orderForm.streetNumber} {orderForm.houseNumber}
            </p>
            <p>{orderForm.zipCode} {orderForm.moreDetails}</p>
            {!shipping && <p><span className='font-semibold'>Pickup Address: </span>749 estrn pkwy Brooklyn NY</p>} 
          </div>} 
          {orderForm && <PayPalPayment orderForm={orderForm} setOrderForm={setOrderForm}/>}
        </div>}
    </div>
  )
}
export default CartPayment