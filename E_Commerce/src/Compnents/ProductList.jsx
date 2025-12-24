import ProductCard from "./ProductCard";

function ProductList({ products, addToCart }) {
  return (
    <div className="products">
      {products.map(product => (
        <ProductCard
          key={product._id}
          product={product}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default ProductList;
