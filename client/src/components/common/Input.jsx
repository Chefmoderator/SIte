import React from "react";

const Input = ({ placeholder, type, className, value="", onChange }) => {
  return (
    <input
      type={type}
      className={className}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
    />
  );
};

export default Input;