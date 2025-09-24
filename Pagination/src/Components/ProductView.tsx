import * as React from "react";
import ProductCard from "./ProductCard";
import { Product } from "./ProductCardTypes";
import "./ProductView.css";

interface ProductViewProps {
  products: Product[];
}

const ProductView = ({ products }: ProductViewProps) => {
  return (
    <div className="productCardsContainer">
      {products.map((product: Product) => {
        return <ProductCard productDetails={product}></ProductCard>;
      })}
    </div>
  );
};

export default ProductView;
