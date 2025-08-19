import React, { useState } from 'react';
import './App.css';
import EmployeeCard from './EmployeeCard';

function App() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [photo, setPhoto] = useState('');

  const handleAddEmployee = () => {
    if (name.trim() === '' || role.trim() === '') {
      alert('Name and Role are required!');
      return;
    }

    const newEmployee = {
      id: Date.now(),
      name,
      role,
      photo: photo || 'https://via.placeholder.com/150' // default image
    };

    setEmployees([...employees, newEmployee]);
    setName('');
    setRole('');
    setPhoto('');
  };

  const handleDelete = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  return (
    <div className="App">
      <nav>
        <h1>Employee Directory</h1>
        <span>Total Employees: {employees.length}</span>
      </nav>

      <div className="form">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={e => setRole(e.target.value)}
        />
        <input
          type="text"
          placeholder="Image URL"
          value={photo}
          onChange={e => setPhoto(e.target.value)}
        />
        <button onClick={handleAddEmployee}>Add Employee</button>
      </div>

      <div className="card-container">
        {employees.map(emp => (
          <EmployeeCard
            key={emp.id}
            name={emp.name}
            role={emp.role}
            photo={emp.photo}
            onDelete={() => handleDelete(emp.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
