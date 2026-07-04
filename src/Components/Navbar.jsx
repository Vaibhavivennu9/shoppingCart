import { FaShoppingBag, FaShoppingCart, FaSearch } from "react-icons/fa";

function Navbar({ cartCount }) {
  return (
    <nav className="bg-white shadow-lg rounded-2xl px-8 py-4 mb-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-cyan-100 p-3 rounded-full">
            <FaShoppingBag className="text-cyan-500 text-2xl" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Shopping Store
            </h1>
            <p className="text-sm text-gray-500">
              Discover. Shop. Enjoy.
            </p>
          </div>
        </div>

        {/* Search Box */}
        <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 w-[420px]">
          <FaSearch className="text-gray-400 mr-3" />

          <input
            type="text"
            placeholder="Search products..."
            className="bg-transparent w-full outline-none text-gray-700"
          />
        </div>

        {/* Cart */}
        <button className="flex items-center gap-2 bg-gradient-to-r from-cyan-400 to-sky-400 text-white px-5 py-3 rounded-full shadow-md hover:scale-105 transition duration-300">
          <FaShoppingCart />
          <span className="font-semibold">
            Cart ({cartCount})
          </span>
        </button>

      </div>
    </nav>
  );
}

export default Navbar;