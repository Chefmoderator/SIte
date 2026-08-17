import React from "react";
import { Link } from "react-router-dom";
import Icon from "../common/Icon";
import "../../assets/styls/layout/NavigatePanel.css";

const NavigatePanel = ({ activeSection, setActiveSection }) => {

    const menuItems = [
        {
            id: "overview",
            name: "Обзор",
            icon: "dashboard",
        },
        {
            id: "users",
            name: "Пользователи",
            icon: "users",
        },
        {
            id: "products",
            name: "Товары",
            icon: "products",
        },
        {
            id: "orders",
            name: "Заказы",
            icon: "orders",
        },
    ];

    return (
        <aside className="adminSidebar">

            <div className="adminLogo">
                <h2>ADMIN</h2>
            </div>

            <nav className="adminNavigation">

                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        className={`adminNavItem ${
                            activeSection === item.id ? "active" : ""
                        }`}
                        onClick={() => setActiveSection(item.id)}
                    >

                        <Icon
                            name={item.icon}
                            size={21}
                            color={
                                activeSection === item.id
                                    ? "#ffffff"
                                    : "#333333"
                            }
                        />

                        <span>{item.name}</span>

                    </button>
                ))}

            </nav>

            <div className="adminSidebarBottom">

                <button className="adminNavItem">
                    <Icon
                        name="LeftArrow"
                        size={21}
                        color="#333333"
                    />

                    <Link className="exit" to={"/"}><span>Выйти</span></Link>
                </button>

            </div>

        </aside>
    );
};

export default NavigatePanel;