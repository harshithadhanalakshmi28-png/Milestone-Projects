import React, { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";

function Home() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await getProducts();
                setProducts(data.slice(0, 8));
            } catch (err) {
                setError("Unable to load products. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div className="home-page">
            <section className="hero">
                <h1>Welcome to ShopEase</h1>
                <p>Discover amazing products at great prices!</p>
            </section>

            <h2 className="section-title">Featured Products</h2>

            {loading && <p>Loading products...</p>}

            {error && <p className="error">{error}</p>}

            <div className="product-grid">
                {!loading && !error && products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>
        </div>
    );
}

export default Home;