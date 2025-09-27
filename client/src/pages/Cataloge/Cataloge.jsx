import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { flattenProducts } from "../../data/flattenProducts";
import { ProductsCatalog } from "../../data/ProductsCatalog";

import "../../assets/styls/pages/catalog.css";

import photo from "../../assets/photos/slider.jpg";

import Image from "../../components/common/Image";

const allProducts = flattenProducts(ProductsCatalog); // кэшируем вне компонента

const Catalog = () => {
  const { category } = useParams();
  const [productGrops, setProductGrops] = useState({});

  useEffect(() => {
    const filteredProducts = allProducts.filter(
      (product) => product.category === category
    );
    const grops = filteredProducts.reduce((acc, product) => {
      if (!acc[product.grop]) {
        acc[product.grop] = [];
      }
      acc[product.grop].push(product.name);
      return acc;
    }, {});
    setProductGrops(grops);
  }, [category]);

  if (!category || Object.keys(productGrops).length === 0) {
    return <p>Товары не найдены</p>;
  }

  return (
    <div className="ProductList">
      {Object.entries(productGrops).map(([grop, names]) => (
        <div key={grop} className="ProductCard">
          <Image src={photo} />
          <Link to={`/catalog/${category}/${grop}`}>{grop}</Link>
          <ul>
            {names.map((name) => (
              <li key={name}>
                <Link to={`/catalog/${category}/${grop}/${name}`}>{name}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Catalog;
