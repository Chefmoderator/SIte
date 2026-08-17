import React from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    useLocation
} from "react-router-dom";

import "./assets/styls/global/app.css";

// Auth
import { AuthProvider } from "./components/softwarte/auth/AuthProvider";
import { useAuth } from "./components/softwarte/auth/useAuth";

// Components
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Loader from "./components/layout/Loader";

// Pages
import Home from "./pages/Home/Home";
import CatalogPage from "./pages/Cataloge/CategoryPage";
import CatalogWrapper from "./pages/Cataloge/CatalogWrapper";
import Catalogs from "./pages/Cataloge/Catalogs";
import Love from "./pages/Usermenu/Love/Love";
import Register from "./pages/Auth/Register";
import Login from "./pages/Auth/Login";
import Account from "./pages/Aсcount/CommonAccount/Account";
import Admin from "./pages/Aсcount/Admin/Admin"

function AppContent() {
    const location = useLocation();
    const hideLayout = location.pathname.startsWith("/auth") || location.pathname.startsWith("/admin")

    const { loading, isAuth, dataUser } = useAuth();


    if (loading) {
        return <Loader />;
    }

    return (
        <div className="wrapper">
            {!hideLayout && <Header statAuth={isAuth} />}

            <main className="content">
                <Routes>
                    <Route path="/" element={<Home />} />

                    <Route path="/catalog/:category/:grop" element={<CatalogPage />} />
                    <Route path="/catalog/:category" element={<CatalogWrapper />} />
                    <Route path="/catalog" element={<Catalogs />} />

                    {isAuth ? (
                        <>
                            <Route path="/account" element={<Account data={dataUser}/>}/>
                            <Route path="/favorite" element={<Love />} />
                        </>
                    ) : (
                        <>
                            <Route path="/auth/login" element={<Login />} />
                            <Route path="/auth/register" element={<Register />} />
                        </>
                    )}
                    <Route path="/admin" element={<Admin />}/>
                </Routes>
            </main>

            {!hideLayout && <Footer />}
        </div>
    );
}

function App() {
    return (
        <Router>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </Router>
    );
}

export default App;