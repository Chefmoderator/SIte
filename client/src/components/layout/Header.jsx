import React, { useState, useRef, useEffect } from "react";
import { Link, } from "react-router-dom";

// css
import "../../assets/styls/layout/Header.css"

//photo
import logo from "../../assets/photos/logo_sad_ta_gorod.png"

//common
import Button from "../common/Button"
import Image from "../common/Image"
import Search from "../common/Search";
import Category from "../common/Category";
import Icon from "../common/Icon";

const Header = () => {

  const [showCatalog, setShowCataloge] = useState(false);
  const catalogRef = useRef(null);

  const toggleCatalog = () => setShowCataloge(prev => !prev);
  const closeCatalog = () => setShowCataloge(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        catalogRef.current &&
        !catalogRef.current.contains(event.target)
      ) {
        closeCatalog();
      }
    };

    if (showCatalog) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showCatalog]);


  const [accountStatus, setAccountStatus] = useState("register");

  useEffect(() => {
    const token = localStorage.getItem("token");
    setAccountStatus(token ? "account" : "register");
  }, []);

  return (
    <div className="header">
      <a href="/"><Image className="header logo" src={logo} alt="logo" /></a>

      <div className="Category" ref={catalogRef}>
        <Button
          onClick={toggleCatalog}
          className={`header catalog-button ${showCatalog ? "active" : ""}`}
          status="children"
        >
          <Icon name={!showCatalog ? "burger" : "close"} size="30px" />
          <p>Каталог</p>
        </Button>

        {showCatalog && (
          <Category
            onItemClick={closeCatalog}
            onMouseLeave={closeCatalog}
          />
        )}
      </div>

      <Search />

      <div className="header right-menu">
        <Link to={"scales"}>
          <Icon name="scales" color="white" size={23} className="header photos" />
        </Link>
        <Link to={"love"}>
          <Icon name="heart" color="white" size={22} className="header photos" />
        </Link>
        <Link to={"bucket"}>
          <Icon name="bucket" color="white" size={20} className="header photos" />
        </Link>
        <Link to={`auth/${accountStatus}`}>
          <Icon name="acount" color="white" size={20} className="header photos"/>
        </Link>

        <select className="header languge-block">
          <option value="">UK</option>
          <option value="RU">RU</option>
          <option value="EN">EN</option>
        </select>
      </div>
    </div>
  );
};

export default Header;
