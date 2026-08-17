import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Button from "../common/Button";
import Icon from "./Icon";
import AuthPopover from "./AuthPopover";
import {useAuth} from "../softwarte/auth/useAuth"

import "../../assets/styls/layout/MainCards.css";
import photo1 from "../../assets/photos/slider.jpg";

const Card = ({ product }) => {
    const navigate = useNavigate();

    const {isAuth} = useAuth();
    const [count, setCount] = useState(1);
    const [shadow, setShadow] = useState("0 4px 12px rgba(0, 0, 0, 0.1)");

    const [hoverScales, setHoverScales] = useState(false);
    const [hoverHeart, setHoverHeart] = useState(false);
    const [hoverBasket, setHoverBasket] = useState(false);

    const [inComparisons, setInComparisons] = useState(false);
    const [inFavorite, setInFavorite] = useState(false);

    const colorScales =
        hoverScales || inComparisons ? "#D4AF37" : "black";

    const colorHeart =
        hoverHeart || inFavorite ? "red" : "black";

    const toggleComparison = async () => {
        if (!isAuth) {
            navigate("/auth/login");
            return;
        }

        try {
            if (inComparisons) {
                await fetch(
                    `http://127.0.0.1:8000/comparisons/${product.id}`,
                    {
                        method: "DELETE",
                        credentials: "include",
                    }
                );

                setInComparisons(false);
            } else {
                await fetch(
                    "http://127.0.0.1:8000/comparisons/",
                    {
                        method: "POST",
                        credentials: "include",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            seed_id: product.id,
                        }),
                    }
                );

                setInComparisons(true);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const toggleFavorite = async () => {
        if (!isAuth) {
            navigate("/auth/login");
            return;
        }

        try {
            if (inFavorite) {
                await fetch(
                    `http://127.0.0.1:8000/favorites/${product.id}`,
                    {
                        method: "DELETE",
                        credentials: "include",
                    }
                );

                setInFavorite(false);
            } else {
                await fetch(
                    "http://127.0.0.1:8000/favorites/",
                    {
                        method: "POST",
                        credentials: "include",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            seed_id: product.id,
                        }),
                    }
                );

                setInFavorite(true);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const addProductsToBasket = async () => {
        if (!isAuth) {
            navigate("/auth/login");
            return;
        }

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/basket/",
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        seed_id: product.id,
                        quantity: count,
                    }),
                }
            );

            const data = await response.json();

            console.log(data);
        } catch (error) {
            console.error(error);
        }
    };

    const changeQty = (delta) => {
        setCount((prev) => {
            const next = prev + delta;

            if (next < 1) return 1;

            if (next > product.stock) {
                alert(`На складі лише ${product.stock} шт.`);
                return product.stock;
            }

            return next;
        });
    };

    const handleCountChange = (e) => {
        let value = e.target.value;

        if (value === "") {
            setCount("");
            return;
        }

        value = Number(value);

        if (isNaN(value)) return;

        if (value < 1) value = 1;

        if (value > product.stock) {
            alert(`На складі лише ${product.stock} шт.`);
            value = product.stock;
        }

        setCount(value);
    };

    const handleBlur = () => {
        if (count === "" || count < 1) {
            setCount(1);
        }
    };

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();

        const dx = e.clientX - rect.left - rect.width / 2;
        const dy = e.clientY - rect.top - rect.height / 2;

        setShadow(
            `${-(dx / 6).toFixed(1)}px ${-(dy / 6).toFixed(
                1
            )}px 30px rgba(0,0,0,.3)`
        );
    };

    const handleMouseLeave = () => {
        setShadow("0 4px 12px rgba(0,0,0,.1)");
    };

    return (
                <div
            className="card"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                boxShadow: shadow,
                transition: "box-shadow .1s ease",
            }}
        >
            <div className="macroMenu">

                <div
                    className="scalesDiv"
                    onMouseEnter={() => setHoverScales(true)}
                    onMouseLeave={() => setHoverScales(false)}
                    onClick={toggleComparison}
                >
                    <Icon
                        className="scalesIcon"
                        name="scales"
                        size={22}
                        color={colorScales}
                    />

                    {!isAuth && hoverScales && (
                        <AuthPopover />
                    )}
                </div>

                <img
                    src={photo1}
                    className="CardImage"
                    alt={product.name}
                />

                <div
                    className="heartDiv"
                    onMouseEnter={() => setHoverHeart(true)}
                    onMouseLeave={() => setHoverHeart(false)}
                    onClick={toggleFavorite}
                >
                    <Icon
                        className="heartIcon"
                        name="heart"
                        size={20}
                        color={colorHeart}
                    />

                    {!isAuth && hoverHeart && (
                        <AuthPopover />
                    )}
                </div>

            </div>

            <small className="articul">
                Артикул: {product.id}
            </small>

            <Link
                to={`/catalog/${product.category}/${product.grop}/${product.name}`}
            >
                <h4>{product.name}</h4>
            </Link>

            <div className="MacroMenu">

                <p style={{ cursor: "default" }}>
                    {product.price}₴
                </p>

                <div className="quantity-controls">

                    <button
                        onClick={() => changeQty(-1)}
                        disabled={count <= 1}
                    >
                        −
                    </button>

                    <input
                        className="countInput"
                        type="number"
                        value={count}
                        min={1}
                        max={product.stock}
                        onChange={handleCountChange}
                        onBlur={handleBlur}
                    />

                    <button
                        onClick={() => changeQty(1)}
                        disabled={count >= product.stock}
                    >
                        +
                    </button>

                </div>

                <div
                    className="addToBasket"
                    onMouseEnter={() => setHoverBasket(true)}
                    onMouseLeave={() => setHoverBasket(false)}
                >

                    <Button
                        onClick={addProductsToBasket}
                        className="bucket"
                    >
                        Купити
                    </Button>

                    {!isAuth && hoverBasket && (
                        <AuthPopover />
                    )}

                </div>

            </div>

        </div>
    );
};

export default Card;