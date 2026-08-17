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
import AuthPopover from "../common/AuthPopover";

const Header = (statAuth) => {
  statAuth = statAuth.statAuth
  console.log(statAuth)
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
        <div className="menuItem">
              <Link to={statAuth ? "scales" : "/auth/login"}>
              <Icon name="scales" color="white" size={23} className="header photos" />
            </Link>
            {!statAuth && <AuthPopover />}
        </div>

          <div className="menuItem">
            <Link to={statAuth ? "love" : "/auth/login"}>
              <Icon name="heart" color="white" size={22} className="header photos" />
            </Link>
            {!statAuth && <AuthPopover />}
        </div>

        <div className="menuItem">
            <Link to={statAuth ? "bucket" : "/auth/login"}>
              <Icon name="bucket" color="white" size={20} className="header photos" />
            </Link>
            {!statAuth && <AuthPopover />}
        </div>

        <div className="menuItem">
            <Link to={statAuth ? "account" : "/auth/login"}>
              <Icon name="acount" color="white" size={20} className="header photos"/>
            </Link>
            {!statAuth && <AuthPopover />}
        </div>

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
