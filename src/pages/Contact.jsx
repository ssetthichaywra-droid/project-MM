import React from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

const Contact = () => {
  return (
    <div>
      <Header />
      <main>
        <h2>ติดต่อเรา</h2>
        <p>
          หากมีข้อสงสัยหรือต้องการให้เราไปรีวิวร้านไหน สามารถติดต่อเราได้ที่:
        </p>
        <ul>
          <li>อีเมล: contact@streetfood.com</li>
          <li>เบอร์โทรศัพท์: 081-234-5678</li>
        </ul>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;