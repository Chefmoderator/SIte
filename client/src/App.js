import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

//css
import "./assets/styls/global/app.css"

//Pages
import Home from "./pages/Home/Home";
import CatalogPage from "./pages/Cataloge/CategoryPage";
import CatalogWrapper from "./pages/Cataloge/CatalogWrapper";
import Catalogs from "./pages/Cataloge/Catalogs";
import Love from "./pages/Usermenu/Love/Love"

//Components
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <Router>
      <div className="wrapper">
        <Header />
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog/:category/:grop" element={<CatalogPage />} />
            <Route path="/catalog/:category" element={<CatalogWrapper />} />
            <Route path="/catalog" element={<Catalogs />} />
            <Route path="/love" element={<Love />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}


export default App;
