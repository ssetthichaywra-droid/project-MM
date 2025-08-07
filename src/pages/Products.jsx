import React from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import CardList from '../components/Cardlist.jsx';

const foodItems = [
  { id: 1, name: 'ผัดไทย', description: 'ผัดไทยรสเด็ด เส้นเหนียวนุ่ม', price: 40, image: 'https://via.placeholder.com/150/ff7f50/ffffff?text=Pad+Thai' },
  { id: 2, name: 'ก๋วยเตี๋ยวเรือ', description: 'ก๋วยเตี๋ยวเรือเข้มข้น หอมเครื่องเทศ', price: 35, image: 'https://via.placeholder.com/150/8a2be2/ffffff?text=Boat+Noodles' },
  { id: 3, name: 'หมูปิ้ง', description: 'หมูปิ้งหอมๆ ราดน้ำจิ้มแจ่ว', price: 10, image: 'https://via.placeholder.com/150/3cb371/ffffff?text=Grilled+Pork' },
  { id: 4, name: 'ข้าวเหนียวมะม่วง', description: 'ข้าวเหนียวมูนกะทิหอมๆ กับมะม่วงหวานฉ่ำ', price: 60, image: 'https://via.placeholder.com/150/ffd700/000000?text=Mango+Sticky+Rice' },
];

const Products = () => {
  return (
    <div>
      <Header />
      <main>
        <h2>เมนูอาหารทั้งหมด</h2>
        <CardList items={foodItems} />
      </main>
      <Footer />
    </div>
  );
};

export default Products;