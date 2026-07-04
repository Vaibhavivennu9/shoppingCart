import ProductCard from "./ProductCard";

function ProductList({ products, addToCart }) {
  return (
    <div className="flex-1">

      {/* Heading */}
      <div className="mb-8">
        <h2 className="text-4xl font-bold text-gray-800">
          Featured Products
        </h2>

        <p className="text-gray-500 mt-2">
          Discover our latest collection with amazing deals.
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>

    </div>
  );
}

export default ProductList;