package com.healthtracker.config;

import com.healthtracker.entity.*;
import com.healthtracker.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private PrescriptionRepository prescriptionRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Initialize doctors
        if (doctorRepository.count() == 0) {
            initializeDoctors();
        }

        // Initialize demo user with sample data
        if (userRepository.count() == 0) {
            initializeDemoUser();
        }
    }

    private void initializeDoctors() {
        List<Doctor> doctors = Arrays.asList(
            new Doctor("Dr. Sarah Johnson", "Cardiology", 
                "https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=400",
                new BigDecimal("4.9"), 
                Arrays.asList("09:00", "10:00", "11:00", "14:00", "15:00", "16:00")),
            
            new Doctor("Dr. Michael Chen", "Dermatology",
                "https://images.pexels.com/photos/6627613/pexels-photo-6627613.jpeg?auto=compress&cs=tinysrgb&w=400",
                new BigDecimal("4.8"),
                Arrays.asList("08:00", "09:00", "13:00", "14:00", "15:00")),
            
            new Doctor("Dr. Emily Rodriguez", "Pediatrics",
                "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=400",
                new BigDecimal("4.9"),
                Arrays.asList("08:30", "10:30", "13:30", "15:30", "16:30")),
            
            new Doctor("Dr. Robert Kim", "Orthopedics",
                "https://images.pexels.com/photos/5452290/pexels-photo-5452290.jpeg?auto=compress&cs=tinysrgb&w=400",
                new BigDecimal("4.7"),
                Arrays.asList("09:00", "11:00", "13:00", "15:00", "17:00"))
        );

        doctorRepository.saveAll(doctors);
    }

    private void initializeDemoUser() {
        // Create demo user
        User demoUser = new User(
            "John", "Doe", "john.doe@email.com",
            passwordEncoder.encode("password123"),
            "+1 (555) 123-4567",
            LocalDate.of(1990, 5, 15),
            "123 Main St, Springfield, IL 62701"
        );
        demoUser = userRepository.save(demoUser);

        // Get doctors for appointments
        List<Doctor> doctors = doctorRepository.findAll();
        if (!doctors.isEmpty()) {
            // Create sample appointments
            Appointment appointment1 = new Appointment(
                demoUser, doctors.get(0),
                LocalDate.now().plusDays(5),
                "10:00", "Regular checkup"
            );
            
            Appointment appointment2 = new Appointment(
                demoUser, doctors.get(2),
                LocalDate.now().plusDays(10),
                "14:00", "Follow-up consultation"
            );
            
            Appointment appointment3 = new Appointment(
                demoUser, doctors.get(1),
                LocalDate.now().minusDays(5),
                "11:00", "Skin examination"
            );
            appointment3.setStatus(Appointment.AppointmentStatus.COMPLETED);

            appointmentRepository.saveAll(Arrays.asList(appointment1, appointment2, appointment3));

            // Create sample prescriptions
            Prescription prescription1 = new Prescription(
                demoUser, "Dr. Sarah Johnson",
                LocalDate.now().minusDays(3),
                "Hypertension",
                "Monitor blood pressure daily. Return in 2 weeks for follow-up."
            );

            Prescription prescription2 = new Prescription(
                demoUser, "Dr. Michael Chen",
                LocalDate.now().minusDays(7),
                "Eczema",
                "Avoid harsh soaps and moisturize regularly."
            );

            prescription1 = prescriptionRepository.save(prescription1);
            prescription2 = prescriptionRepository.save(prescription2);

            // Create medications for prescriptions
            Medication med1 = new Medication(prescription1, "Lisinopril", "10mg", 
                "Once daily", "30 days", "Take with food in the morning");
            
            Medication med2 = new Medication(prescription1, "Hydrochlorothiazide", "25mg",
                "Once daily", "30 days", "Take in the morning");
            
            Medication med3 = new Medication(prescription2, "Hydrocortisone Cream", "1%",
                "Twice daily", "14 days", "Apply thin layer to affected areas");

            prescription1.setMedications(Arrays.asList(med1, med2));
            prescription2.setMedications(Arrays.asList(med3));

            prescriptionRepository.saveAll(Arrays.asList(prescription1, prescription2));
        }
    }
}