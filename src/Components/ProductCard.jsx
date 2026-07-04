import { FaHeart, FaStar } from "react-icons/fa";

function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">

      {/* Wishlist Button */}
      <div className="flex justify-end p-3">
        <button className="text-gray-400 hover:text-red-500 transition">
          <FaHeart />
        </button>
      </div>

      {/* Product Image */}
      <div className="flex justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-44 h-44 object-contain hover:scale-110 transition duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="p-5">

        <h2 className="text-xl font-bold text-gray-800 text-center">
          {product.name}
        </h2>

        {/* Rating */}
        <div className="flex justify-center items-center gap-1 mt-2">
          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />
          <FaStar className="text-yellow-400" />

          <span className="text-sm text-gray-500 ml-1">
            4.9
          </span>
        </div>

        {/* Price */}
        <p className="text-center text-2xl font-bold text-cyan-500 mt-4">
          ₹{product.price}
        </p>

        {/* Button */}
        <button
          onClick={() => addToCart(product)}
          className="w-full mt-6 bg-gradient-to-r from-cyan-400 to-sky-500 text-white font-semibold py-3 rounded-xl shadow-md hover:scale-105 hover:shadow-lg transition duration-300"
        >
          Add To Cart
        </button>

      </div>
    </div>
  );
}

export default ProductCard;