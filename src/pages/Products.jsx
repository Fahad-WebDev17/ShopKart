import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import './Products.css'
import { ShopKartContext } from "../context/ShopKartContext";

function Products() {

  const [selectedCategories, setSelectedCategories] = useState([]);

  const [maxPrice, setMaxPrice] = useState(20000);

  const [selectedRating, setSelectedRating] = useState(0);

  const [availability, setAvailability] = useState('');

  const { products, dispatch, loading, error } = useContext(ShopKartContext);

  const handleCategoryChange = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((item) => item !== category));
    }
    else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

 

  const handleRatingChange = (rating) => {
    setSelectedRating((currentRating) => currentRating === rating ? 0 : rating);
  };

  const filteredProducts = products.filter((product) => {
    const price = Number(String(product.price).replace(/,/g, ''));
    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);
    const matchesPrice = price <= maxPrice;
    const matchesRating =
      selectedRating === 0 || Number(product.rating) >= selectedRating;
    const matchesAvailability =
      availability === '' ||
      (availability === 'in-stock' && product.isAvailable) ||
      (availability === 'out-of-stock' && !product.isAvailable);

    return (
      matchesCategory &&
      matchesPrice &&
      matchesRating &&
      matchesAvailability
    );
  });

  const clearFilters = () => {
    setSelectedCategories([]);
    setMaxPrice(20000);
    setSelectedRating(0);
    setAvailability('');
  };

  const handleAvailabilityChange = (value) => {
    setAvailability((currentAvailability) =>
      currentAvailability === value ? '' : value
    );
  };

  if (loading) {
    return (
      <div className="loading-message">
        <div className="loading-spinner"></div>
        <h2>Loading Products</h2>
        <p>Please wait while we fetch the latest products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-message">
        <div className="error-icon">!</div>
        <h2>Oops! Something went wrong</h2>
        <p>{error}</p>
        <button type="button" onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  return ( 

    <div>

      <main className="products-page">

        <section className="products-banner">

          <div className="banner-content">

            <h1> All <span> Products </span></h1>

            <p> Explore Our Wide Range Of Top Quality Products </p>

          </div>

        </section>

        <section className="products-content">
          <aside className="filter-sidebar">
            <div className="filter-title">
              <h3>FILTERS</h3>

              <button type="button" onClick={clearFilters}>Clear All</button>
            </div>

            <div className="filter-group">
              <h4>Categories</h4>

              <label>
                <input type="checkbox" checked={selectedCategories.includes("Electronics")}
                  onChange={() => handleCategoryChange("Electronics")} />
                Electronics
              </label>


              <label> <input type="checkbox" checked={selectedCategories.includes("Fashion")}
                onChange={() => handleCategoryChange("Fashion")} />Fashion
              </label>

              <label> <input type="checkbox" checked={selectedCategories.includes("Home & Kitchen")}
                onChange={() => handleCategoryChange("Home & Kitchen")} /> Home & Kitchen
              </label>


              <label> <input type="checkbox" checked={selectedCategories.includes("Beauty")}
                onChange={() => handleCategoryChange("Beauty")} />  Beauty
              </label>

              <label> <input type="checkbox" checked={selectedCategories.includes("Sports")}
                onChange={() => handleCategoryChange("Sports")} /> Sports
              </label>


              <label> <input type="checkbox" checked={selectedCategories.includes("Books")}
                onChange={() => handleCategoryChange("Books")} /> Books </label>

            </div>

            <div className="filter-group">

              <h4>Price Range</h4>

              <input type="range" min="199" max="20000"
                value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))}
              />

              <div className="price-range">
                <span>₹199</span>
                <span>₹{maxPrice}</span>
              </div>

            </div>

            <div className="filter-group">

              <h4>Ratings</h4>

              <label> <input type="checkbox" checked={selectedRating === 5}
                onChange={() => handleRatingChange(5)} /> ⭐⭐⭐⭐⭐ & above
              </label>

              <label> <input type="checkbox" checked={selectedRating === 4}
                onChange={() => handleRatingChange(4)} /> ⭐⭐⭐⭐☆ & above
              </label>

              <label> <input type="checkbox" checked={selectedRating === 3}
                onChange={() => handleRatingChange(3)} /> ⭐⭐⭐☆☆ & above
              </label>

            </div>

            <div className="filter-group">
              <h4>Availability</h4>

              <label> <input type="checkbox" checked={availability === "in-stock"}
                onChange={() => handleAvailabilityChange("in-stock")} /> In Stock
              </label>


              <label> <input type="checkbox" checked={availability === "out-of-stock"}
                onChange={() => handleAvailabilityChange("out-of-stock")} /> Out of Stock
              </label>


            </div>
          </aside>



          <div className="products-area">

            <div className="products-header">
              <p>
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>


            <div className="products-grid">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div className="product-card" key={product.id}>
                    <div className="product-image">
                      {product.discount && (
                        <span className="discount-badge">-{product.discount}</span>
                      )}
                      <button className="wishlist-button">♡</button>
                      <img src={product.image} alt={product.name} />
                    </div>
                    <div className="product-info">
                      <small>{product.category}</small>
                      <h3>{product.name}</h3>
                      <div className="rating">
                        ⭐ {product.rating}
                        <span> ({product.reviews})</span>
                      </div>
                      <div className="product-price"> ₹{product.price}
                        <del>₹{product.originalPrice}</del>
                      </div>

                      <div className="product-actions">
                        <Link className="view-details-button" to={`/products/${product.id}`}>
                          View Details
                        </Link>
                        <button className="add-cart-button"
                          onClick={() => {
                            dispatch({ type: "ADD_ITEM", payload: product });
                          }} > 🛒 Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                )) 

              ) : (
                <div className="no-products">
                  <h3>No Products Found !</h3>
                  <p>Try changing your filters.</p>
                </div>
              )}
            </div>
          </div>

        </section>
      </main>
    </div>
  );
}




export default Products
