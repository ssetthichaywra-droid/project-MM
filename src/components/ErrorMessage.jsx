import React from 'react';
// import './ErrorMessage.css'; // สมมติว่ามีไฟล์ CSS สำหรับ ErrorMessage

const ErrorMessage = ({ message }) => {
  if (!message) {
    return null;
  }
  return (
    <div className="error-message">
      <p>{message}</p>
    </div>
  );
};

export default ErrorMessage;