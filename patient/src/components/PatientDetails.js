import React from 'react';

const PatientDetails = ({ patient, onEdit, onDelete, onBack }) => {
  return (
    <div className="patient-details">
      <button className="btn-back" onClick={onBack}>
        Back to List
      </button>
      
      <div className="details-header">
        <h2>{patient.name}'s Medical Record</h2>
        <div className="details-actions">
          <button className="btn-edit" onClick={onEdit}>
            Edit
          </button>
          <button className="btn-delete" onClick={onDelete}>
            Delete
          </button>
        </div>
      </div>

      <div className="details-content">
        <div className="basic-info">
          <h3>Basic Information</h3>
          <p><strong>ID:</strong> {patient.id}</p>
          <p><strong>Age:</strong> {patient.age}</p>
          <p><strong>Gender:</strong> {patient.gender}</p>
          <p><strong>Phone:</strong> {patient.phone}</p>
          <p><strong>Email:</strong> {patient.email || 'N/A'}</p>
          <p><strong>Address:</strong> {patient.address || 'N/A'}</p>
        </div>

        <div className="medical-info">
          <h3>Medical Information</h3>
          <div>
            <h4>Medical History</h4>
            <p>{patient.medicalHistory || 'No medical history recorded'}</p>
          </div>
          <div>
            <h4>Allergies</h4>
            <p>{patient.allergies || 'No known allergies'}</p>
          </div>
          <div>
            <h4>Current Medications</h4>
            <p>{patient.currentMedications || 'No current medications'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDetails;