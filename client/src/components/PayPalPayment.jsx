import { PayPalButtons, PayPalScriptProvider} from "@paypal/react-paypal-js";
import React from "react";
import emailjs from "@emailjs/browser";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { newOrderRequest } from "../redux/features/OrderSlice";
import { resetCartRequest } from "../redux/features/UserAuthSlice";
import { guestResetCart } from "../redux/features/GuestSlice";

const PayPalPayment = ({totalPrice, orderForm, setOrderForm}) => {
  const {user} = useSelector(store => store.userAuthReducer);
  // const { loading } = useSelector(store => store.ordersReducer)
  const nav = useNavigate();
  const dispatch = useDispatch();

  const handlePayment = () => {
    // create new order
    dispatch(newOrderRequest(orderForm))
    // SEND MAIL OF ORDER DETAILS
    // emailjs.send('service_ck4r7al', 'template_8zae1iq', orderForm, 'oFLrAnD5G3pZybW73',{
    //  name: orderForm.name,
    //  user_email: orderForm.email,
    //  shipping: orderForm.shipping ? "Your delivery address:" : "Self Pickup from our store at - 749 estrn pkwy Brooklyn NY",
    //  address: orderForm.shipping ? `${orderForm.city}, ${orderForm.streetNumber}, ${orderForm.houseNumber}` : "",
    //  order: orderForm.cart
    // })
    // reset orderForm after create new order and send the details to client
    setOrderForm(null)
    // reset cart
    if (user) {
      dispatch(resetCartRequest())
    }
    else {
      dispatch(guestResetCart())
    }
    nav("/orderConfirm")  
  }

  return (
    <div className="w-[40%] mx-auto mt-[5%] z-10 relative">
      <PayPalScriptProvider
        options={{
          clientId:
            import.meta.env.CLIENT_ID,
        }}
      >
        <button 
        onClick={handlePayment}
        className="bg-gradient-to-r from-emerald-600 to-green-500 p-[1.5%] w-[100%] hover:shadow-lg text-slate-50 text-xl rounded-md mb-[3%]">
          Payment Test</button>
        <PayPalButtons
          createOrder={(data, actions) => {
            return actions.order.create({
              purchase_units: [
                {
                  amount: {
                    value: totalPrice,
                  },
                },
              ],
            });
          }}
          onApprove={async(data,actions) => {
            const details = await actions.order.capture();
            const name = details.payer.name.given_name;
            handleReset();
            console.log(details);
            console.log(name);
            console.log("pay...");
            handlePayment();
          }}
          onError={error => {
            alert("wrong details try again!")
            console.log(error);
          }}
        />
      </PayPalScriptProvider>
    </div>
  );
};

export default PayPalPayment;
