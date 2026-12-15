import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/api";
import { useCart } from "../context/CartContext";

function ProductDetails() {
    const { id } = useParams();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await getProductById(id);
                setProduct(data);
            } catch (err) {
                setError("Unable to load product details.");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) return <p>Loading product details...</p>;

    if (error) return <p className="error">{error}</p>;

    if (!product) return <p>Product not found.</p>;

    return (
        <div className="product-details">
            <img src={product.image} alt={product.title} />

            <div className="details-info">
                <h1>{product.title}</h1>

                <p>{product.description}</p>

                <h2>${product.price.toFixed(2)}</h2>

                <p>Category: {product.category}</p>

                <p>⭐ {product.rating?.rate || "N/A"}</p>

                <p>
                    Reviews: {product.rating?.count || 0}
                </p>

                <button onClick={() => addToCart(product)}>
                    Add to Cart
                </button>
            </div>
        </div>
    );
}

export default ProductDetails;