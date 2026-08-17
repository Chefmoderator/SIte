import React, { useEffect, useRef, useState } from "react";

import "../../assets/styls/layout/BannerSlider.css";

import Slider from "../../assets/photos/slider.jpg";
import Slider2 from "../../assets/photos/slider2.jpg";
import Slider3 from "../../assets/photos/slider3.jpg";

import Icon from "../common/Icon";
import Button from "../common/Button";
import Image from "../common/Image";

const BannerSlider = () => {
    const banners = [Slider, Slider2, Slider3];
    const [transitionTimer, setTransitionTimer] = useState(0)
    const [index, setIndex] = useState(0);
    const sliderRef = useRef(null);

    const [shadow, setShadow] = useState("0 4px 12px rgba(0, 0, 0, 0.1)");

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((index + 1) % banners.length);
        }, 10000);
        return () => clearInterval(interval)
    }, [banners.length])

    const handleLeft = () => {
        const newIndex = (index - 1 + banners.length) % banners.length;
        setIndex(newIndex);
        setTransitionTimer(0);
    };

    const handleRight = () => {
        const newIndex = (index + 1) % banners.length;
        setIndex(newIndex);
        setTransitionTimer(0);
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

    return (
        <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                boxShadow: shadow,
                transition: "box-shadow 0.1s ease",
            }}
            className="banner"
        >
            <Button status="children" className="Arrow" onClick={handleLeft}>
                <Icon size={45} color="white" name="LeftArrow" />
            </Button>

            <div className="sliders-container">
                <div
                    className="sliders"
                    ref={sliderRef}
                    style={{
                        transform: `translateX(-${index * 100}%)`,
                        transition: "transform 0.5s ease-in-out",
                        display: "flex",
                    }}
                >
                    {banners.map((banner, i) => (
                        <Image key={i} src={banner} className="Photo-slider" />
                    ))}
                </div>
            </div>

            <Button status="children" className="Arrow" onClick={handleRight}>
                <Icon size={45} color="white" name="RightArrow" />
            </Button>
        </div>
    );
};

export default BannerSlider;
