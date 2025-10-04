import { useEffect, useState } from "react"; 
import ProductCard from "./ProductCard"; 
import { productsData } from "../data/products"; 
import "./ProductGrid.css"; 

function ProductGrid() {
   const [products, setProducts] = useState([]);
   const [searchTerm, setSearchTerm] = useState("");
   
  useEffect(() => { 
    setProducts(productsData); 
}, []);

// Filter products by search
  const filteredProducts = products.filter((product) =>
    (product.name || product.productName)
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return( 
    <div className="product-section"> 
    <h2 className="section-title">Featured Products</h2> 

    {/* 🔍 Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

    <div className="product-grid"> 
      {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="no-results">No products found</p>
        )}
      </div>
    </div>
  );
}

export default ProductGrid;
