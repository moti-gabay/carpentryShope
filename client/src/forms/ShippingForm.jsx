import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';


const ShippingForm = ({shipping, freeShipping,totalPrice, orderForm, setOrderForm}) => {
  const {user} = useSelector(store => store.userAuthReducer);
  const {guest} = useSelector(store => store.guestReducer);
  const { register, handleSubmit, reset, formState: { errors }, } = useForm(user ? {
    defaultValues:{
      name:user.name,
      email:user.email
    }} : {});
  const emailReg = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  const phoneReg = /^0\d*$/;
  const numberReg = /^\d+$/;
  const addressReg = /^(?=.*[a-zA-Z])(?=.*\d).+$/;
 
  const onSub = (bodyData) => {
    bodyData.shipping = shipping;
    bodyData.freeShipping = freeShipping;
    bodyData.cart = user ? user.cart : guest.cart
    bodyData.userId = user ? user._id : null;
    bodyData.price = totalPrice
    setOrderForm(bodyData);
    console.log(bodyData);
  }
  useEffect(() => {
    reset()
  },[shipping])

  return (
    <div>
        {!orderForm && <form onSubmit={handleSubmit(onSub)}
        className='bg-slate-50 rounded-md shadow-md p-7 w-[100%] min-[550px]:w-[70%] sm:w-[65%] md:w-[60%] lg:w-[55%] xl:w-[50%]'>
              <div>
                <h2 className='text-2xl sm:text-3xl lg:text-4xl font-semibold pb-[3%]'>{shipping ? "Shipping form" : "Order form to pickup"}</h2>
                <div className="sm:grid grid-cols-2 gap-6">
                    <div className='mb-2 '>
                      <label className='font-semibold text-sm sm:text-base'>Full Name:</label>
                      <input
                      {...register('name', {
                      required: { value: true, message: "name required" },
                      minLength: { value: 3, message: 'minimum 3 character' },
                      maxLength: { value: 15, message: 'maximum 15 character' },
                      })}
                      type='text'
                      className={`block w-[100%] ps-2 py-0.5 outline-none rounded-md text-gray-900 shadow-sm border border-slate-300 focus:border-indigo-600 focus:border-2`}
                      />
                      {errors.name && <p className='m-0 text-sm text-red-600'>{errors.name.message}</p>}
                    </div>
                    <div className='mb-2'>
                      <label className='font-semibold text-sm sm:text-base'>Phone Number:</label>
                      <input
                      {...register('phone', {
                      required: { value: true, message: "phone number required" },
                      minLength: { value: 9, message: 'minimum 9 digits' },
                      maxLength: { value: 10, message: 'maximum 10 digits' },
                      pattern: { value: phoneReg, message: "invalid phone number"}
                      })}
                      type='text'
                      className={`block w-[100%] ps-2 py-0.5 outline-none rounded-md text-gray-900 shadow-sm border border-slate-300 focus:border-indigo-600 focus:border-2`}
                      />
                      {errors.phone && <p className='m-0 text-sm text-red-600'>{errors.phone.message}</p>}
                    </div>
                </div>
                <div className='mb-2'>
                   <label className='font-semibold text-sm sm:text-base'>Email Address:</label>
                   <input
                   {...register('email', {
                   required: { value: true, message: "email required" },
                   minLength: { value: 7, message: 'minimum 7 character' },
                   maxLength: { value: 25, message: 'maximum 25 character' },
                   pattern: { value: emailReg, message: "invalid email"}
                   })}
                   type='email'
                   className={`block w-[100%] sm:w-[46.5%] ps-2 py-0.5 outline-none rounded-md text-gray-900 shadow-sm border border-slate-300 focus:border-indigo-600 focus:border-2`}
                   />
                   {errors.email && <p className='m-0 text-sm text-red-600'>{errors.email.message}</p>}
                </div>
                {shipping && 
                <div>
                  <h3 className='text-xl sm:text-2xl lg:text-3xl mt-[2%] mb-[1%]'>Address to shipping:</h3>
                  <div className="sm:grid grid-cols-2 gap-6">
                    <div className='mb-2'>
                      <label className='font-semibold text-sm sm:text-base'>City:</label>
                      <input
                      {...register('city', {
                      required: { value: true, message: "address required" },
                      minLength: { value: 3, message: 'minimum 3 characters' },
                      maxLength: { value: 15, message: 'maximum 15 characters' },
                      })}
                      type='text'
                      className={`block w-[100%] ps-2 py-0.5 outline-none rounded-md text-gray-900 shadow-sm border border-slate-300 focus:border-indigo-600 focus:border-2`}
                      />
                      {errors.city && <p className='m-0 text-sm text-red-600'>{errors.city.message}</p>}
                    </div>
                    <div className='mb-2'>
                    <label className='font-semibold text-sm sm:text-base'>ZIP Code:</label>
                    <input
                    {...register('zipCode', {
                    required: { value: true, message: "ZIP code required" },
                    minLength: { value: 4, message: 'minimum 4 digits' },
                    maxLength: { value: 15, message: 'maximum 10 digits' },
                    pattern: { value: numberReg, message: "invalid ZIP code"}
                    })}
                    type='text'
                    className={`block w-[100%] ps-2 py-0.5 outline-none rounded-md text-gray-900 shadow-sm border border-slate-300 focus:border-indigo-600 focus:border-2`}
                    />
                    {errors.zipCode && <p className='m-0 text-sm text-red-600'>{errors.zipCode.message}</p>}
                    </div>
                  </div>
                  <div className="sm:grid grid-cols-2 gap-6">
                    <div className='mb-2'>
                      <label className='font-semibold text-sm sm:text-base'>Street and number:</label>
                      <input
                      {...register('streetNumber', {
                      required: { value: true, message: "address required" },
                      minLength: { value: 4, message: 'minimum 4 characters' },
                      maxLength: { value: 25, message: 'maximum 25 characters' },
                      pattern: { value: addressReg, message: "invalid address (name and number)"},
                      })}
                      type='text'
                      className={`block w-[100%] ps-2 py-0.5 outline-none rounded-md text-gray-900 shadow-sm border border-slate-300 focus:border-indigo-600 focus:border-2`}
                      />
                      {errors.streetNumber && <p className='m-0 text-sm text-red-600'>{errors.streetNumber.message}</p>}
                    </div>
                    <div className='mb-2'>
                      <label className='font-semibold text-sm sm:text-base'>House / Apt. number:</label>
                      <input
                      {...register('houseNumber', {
                      required: { value: true, message: "address required" },
                      min: { value: 1, message: 'minimum 1' },
                      max: { value: 100, message: 'maximum 100' },
                      })}
                      type='text'
                      className={`block w-[100%] ps-2 py-0.5 outline-none rounded-md text-gray-900 shadow-sm border border-slate-300 focus:border-indigo-600 focus:border-2`}
                      />
                      {errors.houseNumber && <p className='m-0 text-sm text-red-600'>{errors.houseNumber.message}</p>}
                    </div>
                  </div>
                  <div className='mb-2'>
                      <label className='font-semibold text-sm sm:text-base'>More Address Details:</label>
                      <textarea
                      {...register('moreDetails', {
                      minLength: { value: 5, message: 'minimum 5 cm' },
                      maxLength: { value: 300, message: 'maximum 300 cm' },
                      })}
                      type='text'
                      className={`block w-[100%] ps-2 py-0.5 outline-none rounded-md text-gray-900 shadow-sm border border-slate-300 focus:border-indigo-600 focus:border-2`}
                      />
                      {errors.moreDetails && <p className='m-0 text-sm text-red-600'>{errors.moreDetails.message}</p>}
                  </div>
                </div>}
              </div>
              <div className='py-[2%] '>
                     <button type='submit'
                     className={`w-full sm:me-2 justify-center rounded-md px-3 py-2 text-sm font-semibold text-white shadow-sm bg-amber-800 hover:bg-amber-700 hover:shadow-lg sm:w-auto`}>
                        {shipping ? "Confirm address" : "Confirm details"}
                     </button>
              </div>   
         </form>} 
    </div>
  )
}

export default ShippingForm