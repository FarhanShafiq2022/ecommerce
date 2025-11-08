import React from "react";
import Hero from "../components/Hero/Hero.jsx"
import Popular from "../components/Popular/Popular.jsx";
import Offers from "../components/Offers/Offers.jsx";
import NewCollections from "../components/NewCollections/NewCollection.jsx";
import NewsLetter from "../components/NewLetter/NewsLetter.jsx";
import Footer from "../components/Footer/Footer.jsx";


const Shop = () => {
    return(
        <div>
            <Hero/>
            <Popular/>
            <Offers/>
            <NewCollections/>
            <NewsLetter/>
            <Footer/>
            </div>        
    )
}

export default Shop