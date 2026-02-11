import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom"

//css
import "./assets/styls/global/app.css"

//Pages
import Home from "./pages/Home/Home";
import CatalogPage from "./pages/Cataloge/CategoryPage";
import CatalogWrapper from "./pages/Cataloge/CatalogWrapper";
import Catalogs from "./pages/Cataloge/Catalogs";
import Love from "./pages/Usermenu/Love/Love"
import Register from "./pages/Auth/Register";

//Components
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

function AppContent() {
    const location = useLocation();
    const hide = location.pathname.startsWith("/auth");

    return (
        <div className="wrapper">
            {!hide && <Header />}
            <main className="content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/catalog/:category/:grop" element={<CatalogPage />} />
                    <Route path="/catalog/:category" element={<CatalogWrapper />} />
                    <Route path="/catalog" element={<Catalogs />} />
                    <Route path="/love" element={<Love />} />
                    <Route path="/auth/register" element={<Register />} />
                </Routes>
            </main>
            {!hide && <Footer />}
        </div>
    );
}

function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    );
}

export default App;
