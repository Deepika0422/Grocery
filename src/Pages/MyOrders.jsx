import React from "react";
import { AppUseContext } from "../Context/AppContext";

const statusClass = (status) => {
  switch (status) {
    case 'Order Placed':
    case 'Processing':
      return 'bg-yellow-100 text-yellow-800';
    case 'Shipped':
      return 'bg-blue-100 text-blue-800';
    case 'Delivered':
      return 'bg-green-100 text-green-800';
    case 'Cancelled':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const MyOrders = () => {
  const { orders, currency, products } = AppUseContext();

  // Normalize items helper -> returns items ready to render
  const normalizeOrderItems = (order) => {
    if (!order || !order.items) return [];
    if (Array.isArray(order.items)) {
      return order.items
        .map((it, idx) => {
          const productObj = it.product || it;
          const qty = it.quantity || it.qty || 1;
          const id = productObj?._id || productObj?.id || String(idx);
          const name = productObj?.name || null; // must have a real name
          const image = Array.isArray(productObj?.image)
            ? productObj.image[0]
            : productObj?.image;
          const unitPrice = productObj?.offerPrice || productObj?.price || 0;
          return { id, name, image, qty, unitPrice };
        })
        .filter((row) => !!row.name);
    }
    if (typeof order.items === 'object') {
      return Object.entries(order.items)
        .map(([itemId, qty]) => {
          const p = products.find((x) => x._id === itemId);
          if (!p) return null;
          return {
            id: itemId,
            name: p.name,
            image: p.image?.[0],
            qty,
            unitPrice: p.offerPrice,
          };
        })
        .filter(Boolean);
    }
    return [];
  };

  // Only show orders that have at least one displayable item after normalization
  const validOrders = (Array.isArray(orders) ? orders : [])
    .map((o) => ({ ...o, __displayItems: normalizeOrderItems(o) }))
    .filter((o) => o.__displayItems.length > 0);

  return (
    <div className="mt-10">
      <p className="text-2xl font-medium">My Orders</p>
      <div className="w-16 h-0.5 bg-primary rounded-full mt-1" />

      {validOrders.length === 0 ? (
        <div className="text-center py-16 text-gray-600">No orders yet.</div>
      ) : (
        <div className="mt-6 space-y-4">
          {validOrders.slice().reverse().map((order) => (
            <div key={order.id} className="border rounded p-4 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm text-gray-600">
                  <div>Order ID: <span className="font-mono">{order.id}</span></div>
                  <div>Date: {new Date(order.date).toLocaleString()}</div>
                </div>
                <div className={`px-3 py-1 rounded text-sm ${statusClass(order.status)}`}>{order.status}</div>
              </div>
              <div className="h-px bg-gray-200 my-3" />
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {order.__displayItems.map((row) => (
                  <div key={row.id} className="text-sm text-gray-700 flex items-center gap-3 border rounded p-2">
                    {row.image && (
                      <img src={row.image} alt={row.name} className="w-10 h-10 object-contain border rounded" />
                    )}
                    <div className="flex-1">
                      <div className="truncate font-medium">{row.name}</div>
                      <div className="text-gray-500">Qty: {row.qty}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-sm text-gray-500 mt-3">
                Payment: {order.paymentType}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
