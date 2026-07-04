import { FaShoppingCart } from "react-icons/fa";

function Cart({ cart, cartCount, totalPrice, removeFromCart }) {
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden sticky top-6">

      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-400 to-sky-500 text-white p-5 flex items-center gap-3">
        <FaShoppingCart className="text-2xl" />
        <h2 className="text-xl font-bold">Shopping Cart</h2>
      </div>

      {/* Cart Items */}
      <div className="p-5">

        {cart.length === 0 ? (
          <p className="text-center text-gray-500">
            Your cart is empty.
          </p>
        ) : (
          cart.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 py-4 border-b"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 object-contain rounded-lg bg-gray-100 p-2"
              />

              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">
                  {item.name}
                </h3>

                <p className="text-cyan-500 font-bold">
                  ₹{item.price}
                </p>
              </div>
              <button
                onClick={() => removeFromCart(item)}
                className="text-red-500 hover:text-red-700"
              >
                Remove
              </button>
            </div>
          ))
        )}

        {/* Summary */}
        <div className="mt-6 bg-slate-50 rounded-xl p-4">

          <div className="flex justify-between mb-2">
            <span className="font-medium text-gray-600">
              Total Items
            </span>

            <span className="font-bold">
              {cartCount}
            </span>
          </div>

          <div className="flex justify-between text-lg">
            <span className="font-semibold">
              Total Price
            </span>

            <span className="font-bold text-cyan-500">
              ₹{totalPrice}
            </span>
          </div>

        </div>

        {/* Checkout Button */}
        <button className="w-full mt-6 bg-gradient-to-r from-cyan-400 to-sky-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transition duration-300">
          Proceed to Checkout
        </button>

      </div>
    </div>
  );
}

export default Cart;