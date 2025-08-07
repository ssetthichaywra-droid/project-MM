import React from 'react';
// import './Card.css'; // สมมติว่ามีไฟล์ CSS สำหรับ Card

const Card = ({ item }) => {
  return (
    <div className="card">
      <img src={item.image} alt={item.name} className="card-image" />
      <div className="card-content">
        <h3 className="card-title">{item.name}</h3>
        <p className="card-description">{item.description}</p>
        <p className="card-price">ราคา: {item.price} บาท</p>
      </div>
    </div>
  );
};

export default Card;