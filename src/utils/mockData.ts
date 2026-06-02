import { Doctor, Appointment, Prescription } from '../types';

export const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Athulya Jayan V',
    specialization: 'Cardiology',
    availableSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
  },
  {
    id: '2',
    name: 'Dr. Pranjal Das',
    specialization: 'Dermatology',
    availableSlots: ['08:00', '09:00', '10:00', '13:00', '14:00', '15:00']
  },
  {
    id: '3',
    name: 'Dr. Nikhil',
    specialization: 'Orthopedics',
    availableSlots: ['09:30', '10:30', '11:30', '14:30', '15:30', '16:30']
  },
  {
    id: '4',
    name: 'Dr. Vaidehi',
    specialization: 'Neurology',
    availableSlots: ['08:30', '09:30', '10:30', '13:30', '14:30', '15:30']
  }
];

// Initialize demo data if not exists
const initializeDemoData = () => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
  const prescriptions = JSON.parse(localStorage.getItem('prescriptions') || '[]');

  // Add demo users if they don't exist
  const demoPatient = users.find((u: any) => u.email === 'patient@gmail.com');
  const demoDoctor = users.find((u: any) => u.email === 'doctor@gmail.com');
 
  if (!demoPatient) {
    users.push({
      id: 'patient-1',
      name: 'Patient 1',
      email: 'patient@gmail.com',
      password: 'password123',
      phone: '1234567890',
      role: 'patient',
      dateOfBirth: '2004-05-15'
    });
  }

  if (!demoDoctor) {
    users.push({
      id: 'doctor-1',
      name: 'Doctor 1',
      email: 'doctor@gmail.com',
      password: 'password123',
      phone: '1234567890',
      role: 'doctor',
      specialization: 'General Medicine'
    });
  }


  localStorage.setItem('users', JSON.stringify(users));

  // Add demo appointments for the demo patient
  if (appointments.length === 0) {
    const demoAppointments = [
      {
        id: 'apt-1',
        patientId: 'patient-1',
        doctorId: '1',
        doctorName: 'Dr. Athulya Jayan V',
        date: '2025-01-20',
        time: '10:00',
        status: 'scheduled',
        reason: 'Regular checkup and blood pressure monitoring'
      },
      {
        id: 'apt-2',
        patientId: 'patient-1',
        doctorId: '2',
        doctorName: 'Dr. Pranjal Das',
        date: '2025-01-15',
        time: '14:00',
        status: 'completed',
        reason: 'Skin condition consultation'
      }
    ];
    localStorage.setItem('appointments', JSON.stringify(demoAppointments));
  }

  // Add demo prescriptions for the demo patient
  if (prescriptions.length === 0) {
    const demoPrescriptions = [
      {
        id: 'presc-1',
        patientId: 'patient-1',
        doctorId: '1',
        doctorName: 'Dr. Athulya Jayan V',
        medication: 'Lisinopril',
        dosage: '10mg',
        frequency: 'Once daily',
        duration: '30 days',
        instructions: 'Take in the morning with water. Monitor blood pressure regularly.',
        date: '2025-01-10'
      },
      {
        id: 'presc-2',
        patientId: 'patient-1',
        doctorId: '2',
        doctorName: 'Dr. Pranjal Das',
        medication: 'Hydrocortisone Cream',
        dosage: '1%',
        frequency: 'Twice daily',
        duration: '14 days',
        instructions: 'Apply thin layer to affected area. Avoid contact with eyes.',
        date: '2025-01-08'
      },
      {
        id: 'presc-3',
        patientId: 'patient-1',
        doctorId: '1',
        doctorName: 'Dr. Athulya Jayan V',
        medication: 'Aspirin',
        dosage: '81mg',
        frequency: 'Once daily',
        duration: '90 days',
        instructions: 'Take with food to reduce stomach irritation. Low-dose for heart health.',
        date: '2025-01-05'
      }
    ];
    localStorage.setItem('prescriptions', JSON.stringify(demoPrescriptions));
  }
};

// Initialize demo data on module load
initializeDemoData();

export const getAppointments = (userId: string): Appointment[] => {
  const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
  return appointments.filter((apt: Appointment) => apt.patientId === userId);
};

export const getPrescriptions = (userId: string): Prescription[] => {
  const prescriptions = JSON.parse(localStorage.getItem('prescriptions') || '[]');
  return prescriptions.filter((presc: Prescription) => presc.patientId === userId);
};

export const saveAppointment = (appointment: Appointment) => {
  const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
  appointments.push(appointment);
  localStorage.setItem('appointments', JSON.stringify(appointments));
};

export const savePrescription = (prescription: Prescription) => {
  const prescriptions = JSON.parse(localStorage.getItem('prescriptions') || '[]');
  prescriptions.push(prescription);
  localStorage.setItem('prescriptions', JSON.stringify(prescriptions));
};

export const getAllPatients = () => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  return users.filter((user: any) => user.role === 'patient');
};

export const getAllAppointments = (): Appointment[] => {
  return JSON.parse(localStorage.getItem('appointments') || '[]');
};

export const updateAppointmentStatus = (appointmentId: string, status: 'completed' | 'cancelled') => {
  const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
  const updatedAppointments = appointments.map((apt: Appointment) =>
    apt.id === appointmentId ? { ...apt, status } : apt
  );
  localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
};