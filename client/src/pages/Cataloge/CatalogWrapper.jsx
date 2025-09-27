import React from "react";
import { useLocation } from "react-router-dom";
import Catalog from "./Cataloge";

const CatalogWrapper = () => {
  const location = useLocation();

  return <Catalog key={location.pathname} />;
};

export default CatalogWrapper;
