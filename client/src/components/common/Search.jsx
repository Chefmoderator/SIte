import React, { useState } from "react";
import "../../assets/styls/common/search.css";
import { flattenProducts } from "../../data/flattenProducts";
import { ProductsCatalog } from "../../data/ProductsCatalog";
import Input from "./Input";
import Button from "./Button";
import { Link } from "react-router-dom";

const Search = () => {
  const data = flattenProducts(ProductsCatalog);

  const [SearchText, setSearchText] = useState("");
  const [toggleSearch, setToggleSearch] = useState(false);

  const [CategoryList, setCategoryList] = useState([]);
  const [ProductList, setProductList] = useState([]);
  const [GropList, setGropList] = useState([])

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchText(value);

    const filteredCategories = Array.from(
    new Set(
      data
        .filter((product) =>
          product.category.toLowerCase().includes(value.toLowerCase())
        )
        .map((product) => product.category)
      )
    ).map((category) => {
      return data.find((product) => product.category === category);
    });

    const filteredProducts = data.filter((product) =>
      product.name.toLowerCase().includes(value.toLowerCase())
    );
    
    const filterGrops = data.filter((product) => 
      product.grop.toLowerCase().includes(value.toLowerCase())
    );
    setCategoryList(filteredCategories);
    setProductList(filteredProducts);
    setGropList(filterGrops)

 const hasResults = value.trim() !== "" && (filteredCategories.length > 0 || filteredProducts.length > 0);
  setToggleSearch(hasResults);

  };

  const handleSarch = () => {
    console.log("Ищем:", SearchText);
  };

  const display = !toggleSearch ? "none" : "flex";
  
  const handleMouseLeave = () => {
    setToggleSearch(false)
  }

  return (
    <div className="search">
      <div className="searchMenu">
        <Input
          onChange={handleInputChange}
          value={SearchText}
          className="search-input"
          placeholder="Пошук..."
          type="text"
        />
        <Button onClick={handleSarch} className="search-button" status="children">
          Пошук
        </Button>
      </div>

      <ul onMouseLeave={handleMouseLeave} style={{ display }} className="searchFilter">
        {CategoryList.map((product, index) => (
          <li key={`cat-${index}`}>
            <Link to={`/catalog/${product.category}`}>
              {product.category}
            </Link>
          </li>
        ))}
        {GropList.map((product,index) => (
          <li key={`grop-${index}`}>
            <Link to={`/catalog/${product.category}/${product.grop}`}>
              {product.grop}
            </Link>
          </li>
        ))}
        {ProductList.map((product, index) => (
          <li key={`prod-${index}`}>
            <Link to={`/catalog/${product.category}/${product.grop}/${product.name}`}>
              {product.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Search;
