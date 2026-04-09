import React from 'react';

const InputField = ({ icon: Icon, label, type = 'text', value, onChange, placeholder, required }) => (
  <div className="input-group">
    <label className="input-label">
      <Icon size={18} />
      {label}
    </label>
    <input
      className="input-field"
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
    />
  </div>
);

export default InputField;