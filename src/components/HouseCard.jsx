import React from "react";

//3 tane props kullanıldı.

const HouseCard = ({ house, index, top }) => {
  //Dinamik liste.

  const verify = [
    { label: "Fiyat", value: house.price },
    { label: "Lokasyon", value: house.location },
    { label: "Metrekare", value: house.squareFeet },
    { label: "Dönüm", value: house.acres },
    { label: "Yapım Yılı", value: house.yearBuilt },
    { label: "Yatak Odası", value: house.bedrooms },
    { label: "Banyo", value: house.bathrooms },
    { label: "Diğer Odalar", value: house.otherRooms },
    { label: "Garaj", value: house.garage ? "Evet" : "Hayır" },
    { label: "Klima", value: house.airConditioning ? "Evet" : "Hayır" },
    { label: "Isıtma Sistemi", value: house.heating ? "Evet" : "Hayır" },
    { label: "Lanetli", value: house.haunted ? "Evet" : "Hayır" },
  ];

  return (
    <div className="house-card">
      <p>
        {top} / {index + 1}
      </p>

      <img src={house.image} alt={house.location} />

      <ul>
        {verify.map((item, i) => (
          <li key={i}>
            {item.label} : {item.value}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HouseCard;
