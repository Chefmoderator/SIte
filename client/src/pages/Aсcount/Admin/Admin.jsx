import React, { useState } from "react";
import Icon from "../../../components/common/Icon";
import NavigatePanel from "../../../components/layout/NavigatePanel";

import Dashboard from "../../../components/layout/sections/Dashboard";
import Users from "../../../components/layout/sections/Users";
import Products from "../../../components/layout/sections/Products";
import Orders from "../../../components/layout/sections/Orders";

import "../../../assets/styls/pages/admin.css";

const Admin = () => {
    const [activeSection, setActiveSection] = useState("overview");

    const renderSection = () => {
        switch (activeSection) {
            case "overview":
                return <Dashboard />;

            case "users":
                return <Users />;

            case "products":
                return <Products />;

            case "orders":
                return <Orders />;

            default:
                return <Dashboard />;
        }
    };

    return (
        <div className="adminPage">

            <NavigatePanel
                activeSection={activeSection}
                setActiveSection={setActiveSection}
            />

            <main className="adminMain">

                <header className="adminHeader">

                    <div className="adminHeaderTitle">
                        Панель администратора
                    </div>

                    <div className="adminProfile">

                        <Icon
                            name="acount"
                            size={24}
                            color="black"
                        />

                        <span>Администратор</span>

                    </div>

                </header>

                <section className="adminContent">
                    {renderSection()}
                </section>

            </main>

        </div>
    );
};

export default Admin;