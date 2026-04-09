
import React from 'react';
import { User, Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import InputField from './InputField';

const BirthForm = ({ formData, setFormData, onSubmit }) => {
  const isValid = formData.name && formData.fatherName && formData.birthDate && formData.birthTime && formData.birthPlace;

  return (
    <div className="card">
      <h2 className="form-title">
        <Sparkles size={28} />
        Enter Your Birth Details
      </h2>
      <div className="form-grid">
        <InputField
          icon={User}
          label="Full Name"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          placeholder="Enter your full name"
          required
        />
        <InputField
          icon={User}
          label="Father's Name"
          value={formData.fatherName}
          onChange={(e) => setFormData({...formData, fatherName: e.target.value})}
          placeholder="Enter father's name"
          required
        />
        <InputField
          icon={Calendar}
          label="Birth Date"
          type="date"
          value={formData.birthDate}
          onChange={(e) => setFormData({...formData, birthDate: e.target.value})}
          required
        />
        <InputField
          icon={Clock}
          label="Birth Time"
          type="time"
          value={formData.birthTime}
          onChange={(e) => setFormData({...formData, birthTime: e.target.value})}
          required
        />
        <InputField
          icon={MapPin}
          label="Birth Place"
          value={formData.birthPlace}
          onChange={(e) => setFormData({...formData, birthPlace: e.target.value})}
          placeholder="City, Country"
          required
        />
      </div>
      <button onClick={onSubmit} disabled={!isValid} className="submit-btn">
        <Sparkles size={20} />
        Generate My Horoscope
      </button>
    </div>
  );
};

export default BirthForm;