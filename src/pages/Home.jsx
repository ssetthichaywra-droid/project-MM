import React from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

const Home = () => {
  return (
    <div>
      <Header />
      <main>
        <div className="relative w-full max-w-4xl mx-auto my-8">
          <img
            src="https://s.isanook.com/tr/0/ui/285/1425857/1615462653-9716-th.jpeg"
            alt="Street Food Header"
            className="w-full h-auto object-cover rounded-lg shadow-lg"
          />
          <div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-black"
            style={{
              textShadow: '-1px -1px 0 white, 1px -1px 0 white, -1px 1px 0 white, 1px 1px 0 white',
            }}
          >
            <h2 className="text-4xl font-bold mb-4">ยินดีต้อนรับสู่ Street Food Explorer</h2>
            <p className="text-lg">สำรวจความอร่อยจากตลาดนัดและข้างทางทั่วประเทศไทย</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;