import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { changeOrderStatusRequest } from '../../redux/features/OrderSlice';

const OrderDetails = ({order, setOpenModal}) => {
    const {error} = useSelector(store => store.ordersReducer)
    const {userId, name, email, phone, createdAt, orderNumber, shipping, freeShipping, cart, city, streetNumber, houseNumber, zipCode, moreDetails, status, _id } = order;
    const arrayStatus = ['pending', 'arrive', 'onWay', 'ready', 'late'];
    const dispatch = useDispatch();

    const handleChangeStatus = (id, status) => {
        dispatch(changeOrderStatusRequest({id, status}));
        setOpenModal(false)
    }

  return (
    <div className='px-4 py-2'>
        <h2 className='text-center text-xl font-semibold'>Order Details:</h2>
        <p><span className='font-semibold'>Role:</span> {userId ? "user" : "guest"}</p>
        <p><span className='font-semibold'>Name:</span> {name}</p>
        <p><span className='font-semibold'>Email:</span> {email}</p>
        <p><span className='font-semibold'>Phone:</span> {phone}</p>
        <p><span className='font-semibold'>Order Date:</span> {createdAt.substring(2,19)}</p>
        <p><span className='font-semibold'>Order Number:</span> {orderNumber}</p>
        <p><span className='font-semibold'>Shipping:</span> {shipping ? "Yes" : "No (self pickup)"}</p>
        <p><span className='font-semibold'>Free Shiping:</span> {freeShipping ? "Yes" : "No"}</p>
        <div className='mt-[1%] mb-[2%]'>
            <span className='font-semibold text-lg'>Cart:</span> 
            {cart.map(({name, thickness, length, width, amount, price},i) => (
                <div
                key={i}
                className="text-sm flex ms-[2%] justify-between">
                    <p><span className='font-semibold'>Name:</span> {name}</p>
                    <p><span className='font-semibold'>Sizes:</span> {thickness} * {length} * {width}</p>
                    <p><span className='font-semibold'>Amount:</span> {amount}</p>
                    <p><span className='font-semibold'>price:</span> {price}$</p>
                </div>
            ))}
        </div>
        {city &&
        <div className='mb-[1%] mt-[2%]'>
        <h4 className='text-xl font-semibold '>Shipping Address:</h4>
            <div className="ms-[8%]">
                <p><span className='font-semibold me-[1%]'>Address:</span> {city}, {streetNumber}, {houseNumber}</p>
                <p><span className='font-semibold me-[1%]'>ZIP code:</span> {zipCode}</p>
                {moreDetails && <p>{moreDetails}</p>}
            </div>
        </div>} 
        <div className="font-semibold text-lg">
            <h4 className='mb-[1%]'>Change Order Status:</h4>  
            <select 
            className='select select-sm select-success'
            defaultValue={status}
            onChange={(e) => handleChangeStatus(_id, e.target.value)}>
                {arrayStatus.map((status, i) => (
                    <option 
                    key={i} 
                    value={status}
                    >{status}</option>
                ))}
            </select> 
        </div>
    </div>
  )
}

export default OrderDetails