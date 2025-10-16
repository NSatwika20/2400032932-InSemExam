// src/StudentForm.jsx
import React, { useState } from 'react';

const StudentForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    className: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Name: ${formData.name}\nAge: ${formData.age}\nClass: ${formData.className}`);

  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <label>
        Name:
        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
      </label>
      <label>
        Age:
        <input type="number" name="age" value={formData.age} onChange={handleChange} required />
      </label>
      <label>
        Class:
        <input type="text" name="className" value={formData.className} onChange={handleChange} required />
      </label>
      <button type="submit">Submit</button>
    </form>
  );
};

const styles = {
  form: {
    maxWidth: '400px',
    margin: '30px auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  }
};

export default StudentForm;