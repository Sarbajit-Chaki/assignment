"use client";
import { X } from "lucide-react";
import React, { useEffect, useState } from "react";

const CartComponent = ({ setIsCartOpen }) => {
  const [cartItems, setCartItems] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCartItems(storedItems);
  }, []);

  // Update localStorage whenever cart changes
  //   useEffect(() => {
  //     localStorage.setItem("cartItems", JSON.stringify(cartItems));
  //   }, [cartItems]);

  // Handle quantity increase
  const handleIncrease = (id) => {
    const updated = cartItems.map((item) =>
      item._id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCartItems(updated);
  };

  // Handle quantity decrease
  const handleDecrease = (id) => {
    const updated = cartItems.map((item) =>
      item._id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    setCartItems(updated);
  };

  // 🧹 Remove item from cart
  const handleRemove = (item) => {
    const updated = cartItems.filter(
      (i) =>
        !(
          i._id === item._id &&
          i.variant.color === item.variant.color &&
          i.size === item.size
        )
    );
    setCartItems(updated);
    localStorage.setItem("cartItems", JSON.stringify(updated));
  };

  // Calculate total
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="absolute top-0 right-0 h-screen w-[400px] bg-black text-white z-50 flex flex-col justify-between">
      {/* Header */}
      <div className="w-full p-6 flex justify-between items-center border-b border-gray-800">
        <h1 className="text-2xl font-bold">My Cart</h1>
        <button
          onClick={() => setIsCartOpen(false)}
          className="p-2 rounded-full hover:bg-gray-800"
        >
          <X size={20} />
        </button>
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto p-6">
        {cartItems.length > 0 ? (
          cartItems.map((item, i) => (
            <div key={i} className="flex justify-between items-start mb-6">
              <div className="flex gap-3">
                <img
                  src={item.variant.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-md"
                />
                <div>
                  <h3 className="text-sm font-semibold">{item.name}</h3>
                  <p className="text-xs text-gray-400">
                    {item.variant.color} / {item.size}
                  </p>
                  <div className="flex items-center mt-2 border border-gray-700 rounded-md w-max">
                    <button
                      className="px-2 text-lg"
                      onClick={() => handleDecrease(item._id)}
                    >
                      −
                    </button>
                    <span className="px-3 text-sm">{item.quantity}</span>
                    <button
                      className="px-2 text-lg"
                      onClick={() => handleIncrease(item._id)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <p className="text-sm font-semibold">
                  ${(item.price * item.quantity).toFixed(2)} USD
                </p>
                <button
                  className="text-gray-400 text-sm hover:text-gray-200"
                  onClick={() => handleRemove(item)}
                >
                  ✕
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-400 text-sm text-center mt-8">
            Your cart is empty.
          </p>
        )}

        <hr className="border-gray-800" />
      </div>

      {/* Summary + Checkout */}
      <div className="p-6 border-t border-gray-800 text-sm space-y-2">
        <div className="flex justify-between">
          <p className="text-gray-400">Taxes</p>
          <p>$0.00 USD</p>
        </div>
        <div className="flex justify-between">
          <p className="text-gray-400">Shipping</p>
          <p>Calculated at checkout</p>
        </div>
        <hr className="border-gray-800 my-2" />
        <div className="flex justify-between text-base font-semibold">
          <p>Total</p>
          <p>${total.toFixed(2)} USD</p>
        </div>

        <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-full text-white font-medium">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartComponent;
