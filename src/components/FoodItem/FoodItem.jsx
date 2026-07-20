import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import "./FoodItem.css";
import { StoreContext } from "../../store/StoreContext";

const FoodItem = ({ id, name, description, price, image }) => {
  

  const {cartItem,addToCart,removeFromCart} = useContext(StoreContext);


  return (
    <div>
      <div className="food-item">
        <div className="food-item-img-container">
          <img src={image} alt="" className="food-item-image" />

          {!cartItem[id] ? (
            <img
              src={assets.add_icon_white}
              className="add"
              onClick={() => addToCart(id)}
            />
          ) : (
            <div className="food-item-counter">
              <img
                src={assets.remove_icon_red}
                onClick={() => removeFromCart(id)}
              />
              <p>{cartItem[id]}</p>
              <img
                src={assets.add_icon_green}
                onClick={() => addToCart(id)}
              />
            </div>
          )}
        </div>

        <div className="food-item-info">
          <div className="food-item-name-rating">
            <p>{name}</p>
            <img src={assets.rating_starts} alt="" />
          </div>
          <p className="food-item-des">{description}</p>
          <p className="food-item-price">${price}</p>
        </div>
      </div>
    </div>
  );
};

export default FoodItem;
