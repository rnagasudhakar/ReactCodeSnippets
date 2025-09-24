import React from "react";
import "./App.css";
import ProductView from "./Components/ProductView";
import { Product } from "./Components/ProductCardTypes";

function App() {
  const [pageNumber, setPageNumber] = React.useState(0);
  const [products, setProducts] = React.useState<Product[]>([]);
  const pageLoaderRef = React.useRef(null);

  const fetchData = React.useCallback(async () => {
    const url = `https://dummyjson.com/products?limit=12&skip=${
      pageNumber * 12
    }`;
    const response = await fetch(url);
    const responseJson = await response.json();
    setProducts((prev) => [...prev, ...responseJson.products]);
  }, [pageNumber]);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (enteries) => {
        if (enteries[0].isIntersecting) {
          setPageNumber((prev) => prev + 1);
        }
      },
      {
        threshold: 0.1,
      }
    );
    const currentElement = pageLoaderRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }
    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, []);

  React.useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="mainContainer">
      <h2 className="header">Pagination</h2>
      <ProductView products={products} />
      <div ref={pageLoaderRef}>Hang on Loading Content</div>
    </div>
  );
}

export default App;
