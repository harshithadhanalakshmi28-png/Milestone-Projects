import React, { useEffect, useState } from "react";
import {
    getProducts,
    getCategories
} from "../services/api";
import ProductCard from "../components/ProductCard";

function Products() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [sortOrder, setSortOrder] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [productData, categoryData] = await Promise.all([
                    getProducts(),
                    getCategories()
                ]);

                setProducts(productData);
                setCategories(categoryData);
            } catch (err) {
                setError("Unable to load products. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const filteredProducts = products
        .filter((product) =>
            product.title.toLowerCase().includes(search.toLowerCase())
        )
        .filter((product) =>
            selectedCategory === "all" ||
            product.category === selectedCategory
        )
        .sort((a, b) => {
            if (sortOrder === "low-high") {
                return a.price - b.price;
            }

            if (sortOrder === "high-low") {
                return b.price - a.price;
            }

            return 0;
        });

    return (
        <div className="products-page">
            <h1>Our Products</h1>

            <div className="filters">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                >
                    <option value="all">All Categories</option>

                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>

                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                >
                    <option value="">Sort by Price</option>
                    <option value="low-high">Price: Low to High</option>
                    <option value="high-low">Price: High to Low</option>
                </select>
            </div>

            {loading && <p>Loading products...</p>}

            {error && <p className="error">{error}</p>}

            {!loading && !error && (
                <>
                    <p>{filteredProducts.length} products found</p>

                    <div className="product-grid">
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))
                        ) : (
                            <p>No products found.</p>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}

export default Products;