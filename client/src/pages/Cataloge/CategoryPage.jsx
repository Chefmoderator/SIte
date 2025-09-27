import React, { useState, useMemo } from "react";
import { useParams } from "react-router-dom";

import "../../assets/styls/pages/catalogPage.css";

import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import Icon from "../../components/common/Icon";
import Sorting from "../../components/common/Sorting";

import { flattenProducts } from "../../data/flattenProducts";
import { ProductsCatalog } from "../../data/ProductsCatalog";

const CatalogPage = () => {
  const { category, grop } = useParams();
  const data = flattenProducts(ProductsCatalog);
  const [selectedSort, setSelectedSort] = useState("Популярні");
  const [showSorting, setShowSorting] = useState(false);

  const filteredProducts = useMemo(() => {
    return data.filter(
      (product) => product.category === category && product.grop === grop
    );
  }, [data, category, grop]);

  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    if (selectedSort === "Спочатку дорогі") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (selectedSort === "Спочатку дешеві") {
      sorted.sort((a, b) => a.price - b.price);
    }
    return sorted;
  }, [filteredProducts, selectedSort]);

  const toggleSorting = () => setShowSorting((prev) => !prev);
  const closeSorting = () => setShowSorting(false);
  const handleSortChange = (sortType) => setSelectedSort(sortType);

  return (
    <div className="catalogPage">
      <div className="controls">
        <Button className="button">
          <p>Фильтр</p>
          <Icon name="Filter" color="white" />
        </Button>
        <div className="sorting-wrapper">
          <Button className="button" onClick={toggleSorting}>
            <p>Сортировка</p>
            <Icon name="Sort" color="white" />
          </Button>

          {showSorting && (
            <Sorting
              selected={selectedSort}
              onSortChange={handleSortChange}
              onMouseLeave={closeSorting}
            />
          )}
        </div>
      </div>

      <div className="productList">
        {sortedProducts.map((product) => (
          <Card key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default CatalogPage;
