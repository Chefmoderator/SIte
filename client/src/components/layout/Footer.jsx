import React from "react";

// CSS
import "../../assets/styls/layout/Footer.css";

// Common
import Icon from "../common/Icon";

const Footer = () => {
  const numbers = ["+38 (097) 893-01-12", "+38 (099) 646-61-58"];

  return (
    <div className="footer">
      <div className="BriefInfo">
        <h2 className="NameCompany">Сад і Огород</h2>
        <p className="description">Інтернет-магазин насіння і товарів для городу</p>

        {numbers.map((number) => (
          <p key={number}>
            <Icon color="#6db36d" size={20} name="phone" /> {number}
          </p>
        ))}

        <p>
          <Icon size={20} color="#6db36d" name="mail" /> info@gmail.com
        </p>
      </div>

      <div className="OwnerBlock">
        <p className="owner">Владелец: Ничиталюк Евген Володимирович</p>
      </div>

      <div className="MicroMenu">
        <a className="pages" href="/catalog">Каталог</a>
        <a className="pages" href="/delivery">Доставка</a>
        <a className="pages" href="/contacts">Контакти</a>
        <a className="pages" href="/blog">Влог</a>
      </div>
    </div>
  );
};

export default Footer;
