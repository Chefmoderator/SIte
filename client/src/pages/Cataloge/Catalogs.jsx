import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// css
import "../../assets/styls/pages/catalogs.css";

// photo
import photo from "../../assets/photos/slider.jpg";

// BD
import { flattenProducts } from "../../data/flattenProducts";
import { ProductsCatalog } from "../../data/ProductsCatalog";

// Common
import Image from "../../components/common/Image";

const Catalogs = () => {
    const [productGrops, setProductGrops] = useState({});

    useEffect(() => {
        const data = flattenProducts(ProductsCatalog);
        const grops = data.reduce((acc, product) => {
            if (!acc[product.category]) acc[product.category] = [];
            acc[product.category].push(product.grop);
            return acc;
        }, {});
        setProductGrops(grops);
    }, []);

    return (
        <div className="catalogList">
            {Object.entries(productGrops).map(([category, grops], i) => (
                <div key={i} className="catalogCard">
                    <Image src={photo} />
                    <Link to={`/catalog/${category}`}>{category}</Link>
                    <ul>
                        {grops.map((grop, j) => (
                            <li key={j}>
                                <Link to={`/catalog/${category}/${grop}`}>
                                    {grop}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
};

export default Catalogs;
