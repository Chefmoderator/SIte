import React, { useState } from "react";

// BD
import { flattenProducts } from "../../data/flattenProducts.jsx";
import { ProductsCatalog } from "../../data/ProductsCatalog.jsx";

//common 
import Card from "../common/Card.jsx"

// CSS
import "../../assets/styls/layout/MainCards.css";

const MainCards = () => {
    const products = flattenProducts(ProductsCatalog);

    return (
        <div className="CardsContainer">
            {products.map((product) => (
                <Card key={product.id} product={product} />
            ))}
        </div>
    );
};


export default MainCards;
