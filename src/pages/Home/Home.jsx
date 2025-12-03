import React, { useEffect, useState, useCallback } from "react";
import { useGetProductsQuery } from "../../feature/products/productsApi.js";
import ProductCard from "../../components/Products/ProductCard";
import SearchBar from "../../components/Search/SearchBar";
import "./home.css";

const LIMIT = 20;

const Home = () => {
  const [skip, setSkip] = useState(0);
  const [allProducts, setAllProducts] = useState([]);
  const [query, setQuery] = useState("");

  const { data, isLoading, isFetching } = useGetProductsQuery({
    limit: LIMIT,
    skip,
  });

  console.log("Document height: ", document.body.offsetHeight);

  // Merge pages
  useEffect(() => {
    if (data?.products) {
      setAllProducts((prev) =>
        skip === 0 ? data.products : [...prev, ...data.products]
      );
    }
  }, [data, skip]);

  // SEARCH filter
  const filteredProducts = query
    ? allProducts.filter((p) =>
        p.title.toLowerCase().includes(query.toLowerCase())
      )
    : allProducts;

  // Infinite Scroll Logic (Only when NOT searching)
  const handleScroll = useCallback(() => {
    if (query) return; // STOP infinite scroll during search

    const threshold = 300; // buffer 300px before bottom

    if (
      window.innerHeight + window.scrollY >=
      document.body.offsetHeight - threshold
    ) {
      if (!isFetching) {
        setSkip((prev) => prev + LIMIT);
      }
    }
  }, [isFetching, query]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <div className="home-page">
      <div className="header-section sticky-header">
        <h2>All Products</h2>
        <SearchBar onSearch={(e) => setQuery(e.target.value)} />
      </div>

      <div className="products-container">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {isFetching && !query && <div className="loading">Loading more...</div>}
    </div>
  );
};

export default Home;
