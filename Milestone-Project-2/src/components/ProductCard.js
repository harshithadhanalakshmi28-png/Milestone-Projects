import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
    const { addToCart } = useCart();

    return (
        <div className="product-card">
            <img
                src={product.image}
                alt={product.title}
                className="product-image"
            />

            <h3>{product.title}</h3>

            <p className="price">${product.price.toFixed(2)}</p>

            <p>⭐ {product.rating?.rate || "N/A"}</p>

            <div className="product-actions">
                <Link to={`/products/${product.id}`}>
                    View Details
                </Link>

                <button onClick={() => addToCart(product)}>
                    Add to Cart
                </button>
            </div>
        </div>
    );
}

export default ProductCard;