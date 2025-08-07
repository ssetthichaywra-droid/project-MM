import React from 'react';
import Card from './Card.jsx';
// import './CardList.css'; // สมมติว่ามีไฟล์ CSS สำหรับ CardList

const CardList = ({ items }) => {
  return (
    <div className="card-list">
      {items.map(item => (
        <Card key={item.id} item={item} />
      ))}
    </div>
  );
};

export default CardList;