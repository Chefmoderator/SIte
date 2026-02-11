import React, { useState } from "react";
import Button from "../common/Button.jsx";
import "../../assets/styls/layout/MainCards.css";
import photo1 from "../../assets/photos/slider.jpg";
import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";


const Card = ({ product }) => {
    const [count, setCount] = useState(1);
    const [shadow, setShadow] = useState("0 4px 12px rgba(0, 0, 0, 0.1)");

    const [hoverScales, setHoverScales] = useState(false);
    const [hoverHeart, setHoverHeart] = useState(false);

    const colorScales = hoverScales ? "#D4AF37" : "black";
    const colorHeart = hoverHeart ? "red" : "black";

    const changeQty = (delta) => {
        setCount((prev) => Math.max(1, prev + delta));
        console.log(count)
    };
    
    const handleMouseMove = (e) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const dx = x - centerX;
        const dy = y - centerY;

        const offsetX = -(dx / 6).toFixed(1);
        const offsetY = -(dy / 6).toFixed(1);

        const blur = 30;

        setShadow(`${offsetX}px ${offsetY}px ${blur}px rgba(0, 0, 0, 0.3)`);
    };

    const handleMouseLeave = () => {
        setShadow("0 4px 12px rgba(0, 0, 0, 0.1)");
    };

    async function getSeeds() {
        try {
            const res = await fetch("http://127.0.0.1:8000/seeds/");  
            const data = await res.json();
            return data
        } catch (error) {
            console.log("Ошибка запроса:", error);
            return []
        }
    };

    const addProductsToFavorite = async (e) => {
        try {
            const seeds = await getSeeds()
            const seed = seeds.find(item => item.name === e)

            if (!seed) {
                console.log("Товар не найден:", e);
                return;
            }

            const favorite = await fetch(`http://127.0.0.1:8000/favorites/add`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization":`Bearer ${localStorage.getItem("token")}`

                },
                body: JSON.stringify({
                    seed_id:seed.id
                })
            })

            const response = await favorite.json();
            console.log("Добавлено в избранное:", response);
            
        } catch (error){
            console.log("Ошибка запроса:", error)
        }
    }

    const addProductsToComparisons = async (e) => {
        try {
            const seeds = await getSeeds()
            const seed = seeds.find(item => item.name === e)

            if (!seed) {
                console.log("Товар не найден:", e);
                return;
            }

            const Comparisons = await fetch(`http://127.0.0.1:8000/comparisons/add`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization":`Bearer ${localStorage.getItem("token")}`

                },
                body: JSON.stringify({
                    seed_id:seed.id,
                    culture:seed.culture
                })
            })

            const response = await Comparisons.json();
            console.log("Добавлено в порівняння:", response);
            
        } catch (error){
            console.log("Ошибка запроса:", error)
        }
    }

    const addProductsToBasket = async (e) => {
        try {
            const seeds = await getSeeds()
            const seed = seeds.find(item => item.name === e)

            if (!seed) {
                console.log("Товар не найден:", e);
                return;
            }

            const basket = await fetch(`http://127.0.0.1:8000/basket/add`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization":`Bearer ${localStorage.getItem("token")}`
                },
                body: JSON.stringify({
                    seed_id:seed.id
})
            })

            const response = await basket.json();
            console.log("Добавлено в кошик:", response);
            
        } catch (error){
            console.log("Ошибка запроса:", error)
        }
    }
    

    return (
        <div
            className="card"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                boxShadow: shadow,
                transition: "box-shadow 0.1s ease",
            }}
        >
            <div className="macroMenu">
                <div
                    onMouseEnter={() => setHoverScales(true)}
                    onMouseLeave={() => setHoverScales(false)}
                    className="scalesDiv"
                    onClick={() => addProductsToComparisons(product.name)}
                >
                    <Icon
                        className="scalesIcon"
                        name="scales"
                        size={22}
                        color={colorScales}
                    />
                </div>

                <img
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    src={photo1}
                    className="CardImage"
                    alt={product.name}
                />

                <div
                    className="heartDiv"
                    onMouseEnter={() => setHoverHeart(true)}
                    onMouseLeave={() => setHoverHeart(false)}
                    onClick={() => addProductsToFavorite(product.name)}
                >
                    <Icon
                        className="heartIcon"
                        name="heart"
                        size={20}
                        color={colorHeart}
                    />
                </div>
            </div>

            <small className="articul">Артикул: {product.id}</small>
            <Link to={`/catalog/${product.category}/${product.grop}/${product.name}`}>
                <h4>{product.name}</h4>
            </Link>

            <div className="MacroMenu">
                <p style={{ cursor: "default" }}>{product.price} ₴</p>
                <div className="quantity-controls">
                    <button onClick={() => changeQty(-1)}>−</button>
                    <span>{count}</span>
                    <button onClick={() => changeQty(1)}>+</button>
                </div>
                <Button onClick={() => addProductsToBasket(product.name)} className="bucket">Купить</Button>
            </div>
        </div>
    );
};

export default Card;
