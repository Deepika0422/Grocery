import React, { useState, useMemo } from "react";
import { AppUseContext } from "../Context/AppContext";

const Checkout = () => {
  const {
    user,
    setShowLogin,
    cartItems,
    products,
    getCartTotal,
    currency,
    placeOrder,
    navigate,
  } = AppUseContext();

  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    email: user?.email || "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "IN",
    phone: "",
  });
  const [paymentType, setPaymentType] = useState("COD");

  const cartList = useMemo(() => Object.entries(cartItems), [cartItems]);
  const total = getCartTotal();

  const submitOrder = (e) => {
    e.preventDefault();
    if (!user) {
      setShowLogin(true);
      return;
    }
    if (cartList.length === 0) return;

    const order = placeOrder({ address, paymentType });
    navigate("/my-orders");
  };

  return (
    <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <p className="text-2xl font-medium">Checkout</p>
        <div className="w-16 h-0.5 bg-primary rounded-full mt-1" />

        <form className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={submitOrder}>
          <div>
            <label className="text-sm">First Name</label>
            <input className="w-full border rounded p-2" required value={address.firstName} onChange={(e)=>setAddress({...address, firstName: e.target.value})} />
          </div>
          <div>
            <label className="text-sm">Last Name</label>
            <input className="w-full border rounded p-2" required value={address.lastName} onChange={(e)=>setAddress({...address, lastName: e.target.value})} />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm">Email</label>
            <input type="email" className="w-full border rounded p-2" required value={address.email} onChange={(e)=>setAddress({...address, email: e.target.value})} />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm">Street</label>
            <input className="w-full border rounded p-2" required value={address.street} onChange={(e)=>setAddress({...address, street: e.target.value})} />
          </div>
          <div>
            <label className="text-sm">City</label>
            <input className="w-full border rounded p-2" required value={address.city} onChange={(e)=>setAddress({...address, city: e.target.value})} />
          </div>
          <div>
            <label className="text-sm">State</label>
            <input className="w-full border rounded p-2" required value={address.state} onChange={(e)=>setAddress({...address, state: e.target.value})} />
          </div>
          <div>
            <label className="text-sm">Zipcode</label>
            <input className="w-full border rounded p-2" required value={address.zipcode} onChange={(e)=>setAddress({...address, zipcode: e.target.value})} />
          </div>
          <div>
            <label className="text-sm">Country</label>
            <input className="w-full border rounded p-2" required value={address.country} onChange={(e)=>setAddress({...address, country: e.target.value})} />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm">Phone</label>
            <input className="w-full border rounded p-2" required value={address.phone} onChange={(e)=>setAddress({...address, phone: e.target.value})} />
          </div>

          <div className="md:col-span-2">
            <p className="font-medium mb-2">Payment Method</p>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 border rounded px-3 py-2 cursor-pointer">
                <input type="radio" name="payment" value="COD" checked={paymentType === 'COD'} onChange={()=>setPaymentType('COD')} />
                Cash on Delivery
              </label>
              <label className="flex items-center gap-2 border rounded px-3 py-2 cursor-pointer">
                <input type="radio" name="payment" value="Online" checked={paymentType === 'Online'} onChange={()=>setPaymentType('Online')} />
                Online (mock)
              </label>
            </div>
          </div>

          <div className="md:col-span-2">
            <button className="mt-2 w-full md:w-64 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded">Place Order</button>
          </div>
        </form>
      </div>

      <div className="lg:col-span-1 border rounded p-4 h-max bg-white">
        <p className="font-medium mb-3">Order Summary</p>
        <div className="space-y-2 max-h-80 overflow-auto pr-2">
          {cartList.map(([itemId, qty]) => {
            const p = products.find((x) => x._id === itemId);
            if (!p) return null;
            return (
              <div key={itemId} className="flex justify-between text-sm">
                <span className="truncate">{p.name} × {qty}</span>
                <span>{currency}{p.offerPrice * qty}</span>
              </div>
            );
          })}
        </div>
        <div className="h-px bg-gray-200 my-3" />
        <div className="flex justify-between font-semibold">
          <span>Total</span>
          <span>{currency}{total}</span>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
