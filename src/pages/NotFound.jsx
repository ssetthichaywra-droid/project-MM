import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>404 - ไม่พบหน้าเว็บ</h2>
      <p>ขออภัย, หน้าที่คุณกำลังค้นหาไม่มีอยู่</p>
      <Link to="/">
        <button>กลับไปหน้าแรก</button>
      </Link>
    </div>
  );
};

export default NotFound;