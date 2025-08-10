// Mock API service - in a real app, this would make actual HTTP requests

let patients = [
  {
    id: 1,
    name: 'John Doe',
    age: 45,
    gender: 'Male',
    phone: '555-123-4567',
    email: 'john.doe@example.com',
    address: '123 Main St, Anytown, USA',
    medicalHistory: 'Hypertension, Type 2 Diabetes',
    allergies: 'Penicillin',
    currentMedications: 'Metformin, Lisinopril'
  },
  // Add more sample patients as needed
];

let nextId = patients.length + 1;

export const getAllPatients = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return [...patients];
};

export const addPatient = async (patientData) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const newPatient = { id: nextId++, ...patientData };
  patients.push(newPatient);
  return newPatient;
};

export const updatePatient = async (id, patientData) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const index = patients.findIndex(p => p.id === id);
  if (index !== -1) {
    patients[index] = { ...patients[index], ...patientData };
    return patients[index];
  }
  throw new Error('Patient not found');
};

export const deletePatient = async (id) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  patients = patients.filter(p => p.id !== id);
};