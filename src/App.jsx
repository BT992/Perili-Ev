import React from "react";
import "./styles.css";
import housesForSale from "./data/housesForSale";
import HouseCard from "./components/HouseCard";

export default function App() {
  const houseCards = housesForSale.map((houseData, index, array) => (
    
    //map dahilindeki JSX, HouseCard ile değiştirildi. JSX ayrı component dosyasına alındı.
    <HouseCard
      key={houseData.id}
      house={houseData} //house objesi tek prop geçildi.
      index={index}
      top={array.length}
    />
  ));

  return (
    <div className="wrapper">
      <header>
        <img className="logo" src="images/logo.png" alt="logoPic" />
      </header>
      <div className="house-cards-container">{houseCards}</div>
    </div>
  );
}
