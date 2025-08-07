import React from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

const About = () => {
  return (
    <div>
      <Header />
      <main>
        <h2>เกี่ยวกับเรา</h2>
        <p>เว็บไซต์นี้ถูกสร้างขึ้นเพื่อเป็นแหล่งรวบรวมข้อมูลอาหารริมทางที่อร่อยและราคาประหยัด</p>
      </main>
      <Footer />
    </div>
  );
};

export default About;