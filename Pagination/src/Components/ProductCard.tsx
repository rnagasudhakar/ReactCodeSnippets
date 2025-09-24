import * as React from "react";
import { Product } from "./ProductCardTypes";
import "./ProductCard.css";

interface ProductCardProps {
  productDetails: Product;
}

const ProductCard = ({ productDetails }: ProductCardProps) => {
  const { images, title, description } = productDetails;

  return (
    <div className="productCardContainer">
      {images.length > 0 && (
        <img
          src={images[0]}
          alt="imagePlaceHolder"
          style={{ aspectRatio: 1, width: "100%", objectFit: "cover" }}
        ></img>
      )}
      <div className="productInfo">
        <div className="title">{title}</div>
        <div className="description">{description}</div>
      </div>
    </div>
  );
};

export default ProductCard;
