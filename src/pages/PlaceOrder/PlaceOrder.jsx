import React, { useContext } from "react";
import "./PlaceOrder.css"
import { StoreContext } from "../../store/StoreContext";
// import "../../output.css"

const PlaceOrder = () => {
   const {getTotalCartAmount}= useContext(StoreContext);



  return <div className="place-order">
    <div className="place-order-left">
      <p className="title">Delivery Information</p>
      <div className="multi-fields">
        <input type="text" placeholder="First Name" />
        <input type="text" placeholder="Last Name" />
      </div>
      <input type="text" placeholder="Enter Email Address" />
      <input type="text" placeholder="Enter Street" />
      <div className="multi-fields">
        <input type="text" placeholder="city" />
        <input type="text" placeholder="State" />
      </div>
      <div className="multi-fields">
        <input type="text" placeholder="pin code" />
        <input type="text" placeholder="Contry" />
      </div>
      <input type="text" placeholder="phone number"/>
    </div>
    <div className="place-order-right">
      <div className="cart-totals">
        <h2>cart Total</h2>
        <div>
          <div className="cart-total-details">
            <p>subtotal</p>
            <p>${getTotalCartAmount()}</p>
          </div>
          <hr />
          <div className="cart-total-details">
            <p>Delivery Fee</p>
            <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
          </div>
          <div className="cart-total-details">
            <b>Total</b>
            <b>${getTotalCartAmount() === 0 ? 0: getTotalCartAmount() + 2}</b>
          </div>
        </div>
        <button>PROCEED TO PAYMENT</button>
      </div>
    </div>

  </div>;
};

export default PlaceOrder;
