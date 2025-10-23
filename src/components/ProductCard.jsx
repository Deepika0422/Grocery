import React from "react";
import { assets } from "../assets/images/assets";
import { AppUseContext } from "../Context/AppContext";

const ProductCard = ({ product }) => {
  const { currency, addCart, removeCart, cartItems, navigate } =
    AppUseContext();

  return (
    product && (
      <div
        onClick={() => {
          navigate(
            `/products/${product.category.toLowerCase()}/${product._id}`
          );
          scrollTo(0, 0);
        }}
        className="border border-gray-500/20 rounded-md md:px-4 px-3 py-3 bg-white w-full"
      >
        <div className="group cursor-pointer flex items-center justify-center px-2">
          <img
            className="group-hover:scale-105 transition max-w-16 sm:max-w-20 md:max-w-24 lg:max-w-30"
            src={product.image[0]}
            alt={product.name}
          />
        </div>
        <div
          className="text-gray-500/60 text-xs sm:text-sm"
          style={{ padding: 10 }}
        >
          <p className="mb-1">{product.category}</p>
          <p className="text-gray-700 font-medium text-base sm:text-lg truncate w-full leading-tight">
            {product.name}
          </p>
          <div className="flex items-center gap-0.5">
            {Array(5)
              .fill("")
              .map((_, i) => (
                <img
                  key={i}
                  className="w-3 sm:w-3.5 md:w-4"
                  src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                  alt="star"
                />
              ))}
            <p>(4)</p>
          </div>
          <div className="flex items-end justify-between mt-3">
            <p className="md:text-xl text-sm sm:text-base font-medium text-primary leading-tight">
              {currency}{product.offerPrice}{" "}
              <span className="text-gray-500/60 md:text-sm text-xs line-through">
                {currency}{product.price}
              </span>
            </p>
            <div
              className="text-primary"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              {!cartItems[product._id] ? (
                <button
                  className="flex items-center justify-center gap-1 bg-primary-100 border border-primary-300 md:w-[80px] w-[70px] h-[44px] rounded cursor-pointer text-primary-600 font-medium text-sm"
                  onClick={() => addCart(product._id)}
                >
                  <img src={assets.cart_icon} alt="cart_icon"></img>
                  Add
                </button>
              ) : (
                <div className="flex items-center justify-center gap-2 md:w-20 w-18 h-[44px] bg-primary/25 rounded select-none">
                  <button
                    onClick={() => removeCart(product._id)}
                    className="cursor-pointer text-lg px-3 h-full font-medium hover:bg-primary/30 rounded-l transition-colors"
                  >
                    −
                  </button>
                  <span className="w-6 text-center font-medium">
                    {cartItems[product._id]}
                  </span>
                  <button
                    onClick={() => addCart(product._id)}
                    className="cursor-pointer text-lg px-3 h-full font-medium hover:bg-primary/30 rounded-r transition-colors"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default ProductCard;
