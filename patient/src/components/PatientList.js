import React, { useState } from 'react';
import SearchBar from './SearchBar';

const PatientList = ({ patients, onSelectPatient, onEditPatient, onDeletePatient, onAddNew }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.id.toString().includes(searchTerm) ||
    patient.phone.includes(searchTerm)
  );

  return (
    <div className="patient-list">
      <div className="list-header">
        <h2>Patient Records</h2>
        <button className="btn-add" onClick={onAddNew}>
          Add New Patient
        </button>
      </div>
      <SearchBar value={searchTerm} onChange={setSearchTerm} />
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredPatients.map(patient => (
            <tr key={patient.id}>
              <td>{patient.id}</td>
              <td>
                <button className="btn-link" onClick={() => onSelectPatient(patient)}>
                  {patient.name}
                </button>
              </td>
              <td>{patient.age}</td>
              <td>{patient.gender}</td>
              <td>{patient.phone}</td>
              <td>
                <button className="btn-edit" onClick={() => onEditPatient(patient)}>
                  Edit
                </button>
                <button className="btn-delete" onClick={() => onDeletePatient(patient.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientList;