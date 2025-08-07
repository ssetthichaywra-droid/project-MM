import React from 'react';
// import './Button.css'; // สมมติว่ามีไฟล์ CSS สำหรับ Button

const Button = ({ onClick, children }) => {
  return (
    <button className="button" onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;