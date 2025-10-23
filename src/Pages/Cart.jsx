import React from "react";
import { AppUseContext } from "../Context/AppContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const {
    products,
    cartItems,
    addCart,
    removeCart,
    updateCartItem,
    getCartTotal,
    currency,
    navigate,
  } = AppUseContext();

  const items = Object.entries(cartItems);

  const renderRow = ([itemId, qty]) => {
    const product = products.find((p) => p._id === itemId);
    if (!product) return null;
    const lineTotal = product.offerPrice * qty;

    return (
      <div key={itemId} className="flex items-center justify-between border-b border-gray-200 py-4">
        <div className="flex items-center gap-3">
          <img src={product.image[0]} alt={product.name} className="w-16 h-16 object-contain border rounded" />
          <div>
            <p className="font-medium">{product.name}</p>
            <p className="text-gray-500 text-sm">{currency}{product.offerPrice} each</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => removeCart(itemId)} className="px-3 py-1 border rounded">−</button>
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => {
              const val = Math.max(1, Number(e.target.value) || 1);
              updateCartItem(itemId, val);
            }}
            className="w-14 border rounded text-center py-1"
          />
          <button onClick={() => addCart(itemId)} className="px-3 py-1 border rounded">+</button>
        </div>
        <div className="w-24 text-right font-medium">
          {currency}{lineTotal}
        </div>
      </div>
    );
  };

  const total = getCartTotal();

  return (
    <div className="mt-10">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-2xl font-medium">Your Cart</p>
          <div className="w-16 h-0.5 bg-primary rounded-full mt-1" />
        </div>
        <Link to="/products" className="text-primary">Continue shopping</Link>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-600">Your cart is empty.</p>
          <button className="mt-4 px-6 py-2 bg-primary text-white rounded" onClick={() => navigate('/products')}>Browse products</button>
        </div>
      ) : (
        <>
          <div className="mt-6 divide-y">
            {items.map(renderRow)}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-6 justify-end items-end">
            <div className="border rounded p-4 w-full sm:w-96 bg-white">
              <div className="flex justify-between text-base">
                <span>Subtotal</span>
                <span>{currency}{total}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>Delivery</span>
                <span>Free</span>
              </div>
              <div className="h-px bg-gray-200 my-3" />
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>{currency}{total}</span>
              </div>
              <button
                className="mt-4 w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded"
                onClick={() => navigate('/checkout')}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
