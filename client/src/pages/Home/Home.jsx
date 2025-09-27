import React from "react";

//css
import "../../assets/styls/pages/home.css"

//layout
import BannerSlider from "../../components/layout/BannerSlider"
import MainCards from "../../components/layout/MainCards";

const Home = () => {
    return (
        <div className="Home">
            <BannerSlider />
            <MainCards />
        </div>
    )
}

export default Home;