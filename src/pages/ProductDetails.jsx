import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ShopKartContext } from "../context/ShopKartContext";
import { getProductDetails } from "../services/service";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const { dispatch } = useContext(ShopKartContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isCurrentRequest = true;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await getProductDetails(id);

        if (isCurrentRequest) {
          setProduct(response.data);
        }
      } catch {
        if (isCurrentRequest) {
          setError("Unable to load this product.");
        }
      } finally {
        if (isCurrentRequest) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      isCurrentRequest = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="details-status">
        <div className="loading-spinner"></div>
        <h2>Loading product details...</h2>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="details-status details-error">
        <h2>Product not found</h2>
        <p>{error || "This product is unavailable."}</p>
        <Link to="/products">Back to products</Link>
      </div>
    );
  }

  const specifications = Object.entries(product.specifications || {});
  const reviews = product.customerReviews || [];

  return (
    <main className="product-details-page">
      <Link className="back-link" to="/products">
        &larr; Back to all products
      </Link>

      <section className="product-details-card">
        <div className="details-image">
          <span className="details-discount">-{product.discount}</span>
          <img src={product.image} alt={product.name} />
        </div>

        <div className="details-summary">
          <p className="details-category">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="details-brand">by {product.brand}</p>

          <div className="details-rating">
            <span>★ {product.rating}</span>
            <span>{product.reviews} reviews</span>
          </div>

          <p className="details-short-description">{product.shortDescription}</p>

          <div className="details-price">
            <strong>₹{Number(product.price).toLocaleString("en-IN")}</strong>
            <del>₹{Number(product.originalPrice).toLocaleString("en-IN")}</del>
            <span>{product.discount} off</span>
          </div>

          <p className={`details-availability ${product.availability === "In Stock" ? "in-stock" : "out-of-stock"}`}>
            {product.availability}
          </p>

          <button
            className="details-add-cart"
            type="button"
            disabled={product.availability !== "In Stock"}
            onClick={() => dispatch({ type: "ADD_ITEM", payload: product })}
          >
            🛒 Add to Cart
          </button>
        </div>
      </section>

      <section className="details-section">
        <h2>About this product</h2>
        <p>{product.description}</p>

        {product.keyFeatures?.length > 0 && (
          <>
            <h3>Key features</h3>
            <ul>
              {product.keyFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </>
        )}
      </section>

      {specifications.length > 0 && (
        <section className="details-section">
          <h2>Specifications</h2>
          <dl className="specifications-grid">
            {specifications.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {reviews.length > 0 && (
        <section className="details-section">
          <h2>Customer reviews</h2>
          <div className="reviews-list">
            {reviews.map((review, index) => (
              <article className="review-card" key={`${review.name}-${index}`}>
                <div>
                  <strong>{review.name}</strong>
                  <span>★ {review.rating}</span>
                </div>
                <p>{review.comment}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default ProductDetails;
