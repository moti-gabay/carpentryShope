import React from 'react'
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const OrderConfirm = () => {
  const {user} = useSelector(store => store.userAuthReducer);
  const date = new Date();
 
  return (
    <div className='min-h-screen'>
      <div className="w-[90%] sm:w-[60%] mx-auto mt-[5%]">
        <div className="flex justify-between items-center mb-[6%] md:mb-[4%]">
          <p>{date.toString().substring(3,21)}</p>
          <img className='rounded-full w-[10%]' src="../../images/logo4.jpeg" alt="" />
        </div>
        <p className='text-center text-lg sm:text-xl md:text-2xl lg:text-3xl font-serif font-semibold mb-[2%]'>Thank you for your order!</p>
        <p className='text-center'>Order Number: 123456</p>
        <div className="px-[3%] mt-[2%]">
        <p>Hi {user ? user.name : "costumer"}!</p>
        <p>Thank you for your order! We're excited to make your order ready as soon as possible.</p>
        <p>The receipt and order details has been send to you on your email account.</p>
        <p>We hope you enjoy your new product! If you have any questions, please don't hesitate to contact us.</p>
        <div className="text-lg mt-2 font-serif mb-4 sm:mb-0">
          <p>Sincerely,</p>
          <p>TreeCraft Carpentry Team.</p> 
        </div>
</div>
</div>
    </div>
  )
}

export default OrderConfirm