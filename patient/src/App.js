import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import PatientList from './components/PatientList';
import PatientForm from './components/PatientForm';
import PatientDetails from './components/PatientDetails';
import { getAllPatients, addPatient, updatePatient, deletePatient } from './services/api';

function App() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [view, setView] = useState('list'); // 'list', 'form', 'details'

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const data = await getAllPatients();
      setPatients(data);
    } catch (error) {
      console.error('Error fetching patients:', error);
    }
  };

  const handleAddPatient = async (patientData) => {
    try {
      await addPatient(patientData);
      fetchPatients();
      setView('list');
    } catch (error) {
      console.error('Error adding patient:', error);
    }
  };

  const handleUpdatePatient = async (id, patientData) => {
    try {
      await updatePatient(id, patientData);
      fetchPatients();
      setView('list');
      setSelectedPatient(null);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating patient:', error);
    }
  };

  const handleDeletePatient = async (id) => {
    try {
      await deletePatient(id);
      fetchPatients();
      if (selectedPatient && selectedPatient.id === id) {
        setSelectedPatient(null);
      }
    } catch (error) {
      console.error('Error deleting patient:', error);
    }
  };

  const handleEditPatient = (patient) => {
    setSelectedPatient(patient);
    setIsEditing(true);
    setView('form');
  };

  return (
    <div className="app">
      <Navbar setView={setView} />
      <div className="container">
        {view === 'list' && (
          <PatientList
            patients={patients}
            onSelectPatient={(patient) => {
              setSelectedPatient(patient);
              setView('details');
            }}
            onEditPatient={handleEditPatient}
            onDeletePatient={handleDeletePatient}
            onAddNew={() => {
              setSelectedPatient(null);
              setIsEditing(false);
              setView('form');
            }}
          />
        )}
        {view === 'form' && (
          <PatientForm
            patient={selectedPatient}
            isEditing={isEditing}
            onSubmit={isEditing ? 
              (data) => handleUpdatePatient(selectedPatient.id, data) : 
              handleAddPatient}
            onCancel={() => setView('list')}
          />
        )}
        {view === 'details' && selectedPatient && (
          <PatientDetails
            patient={selectedPatient}
            onEdit={() => handleEditPatient(selectedPatient)}
            onDelete={() => handleDeletePatient(selectedPatient.id)}
            onBack={() => setView('list')}
          />
        )}
      </div>
    </div>
  );
}

export default App;