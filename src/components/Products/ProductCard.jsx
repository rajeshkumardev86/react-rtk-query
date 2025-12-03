import React from "react";
import styles from "./ProductCard.module.css";

const ProductCard = ({ product }) => {
  return (
    <div className={styles.card}>
      <img src={product.thumbnail} alt={product.title} />
      <h4>{product.title}</h4>
      <p>${product.price}</p>
    </div>
  );
};

export default ProductCard;
