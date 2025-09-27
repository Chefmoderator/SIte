import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

// css
import "../../assets/styls/common/category.css";

// data
import { flattenProducts } from "../../data/flattenProducts";
import { ProductsCatalog } from "../../data/ProductsCatalog";

const Category = ({ onItemClick, onMouseLeave }) => {
  const listRef = useRef(null);
  const data = flattenProducts(ProductsCatalog);

  const uniqueCategories = Array.from(new Set(data.map(p => p.category)));

  const handleClick = (e) => {
    e.stopPropagation();  
    onItemClick();        
  };

  return (
    <ul onMouseLeave={onMouseLeave} ref={listRef} className="catalog-page">
      {uniqueCategories.map((category) => (
        <li onClick={handleClick} key={category} className="category">
          <Link to={`/catalog/${category}`} className="category-link">
            {category}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default Category;
