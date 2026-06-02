package com.healthtracker.controller;

import com.healthtracker.dto.AppointmentRequest;
import com.healthtracker.dto.AppointmentResponse;
import com.healthtracker.entity.Appointment;
import com.healthtracker.entity.Doctor;
import com.healthtracker.entity.User;
import com.healthtracker.repository.AppointmentRepository;
import com.healthtracker.repository.DoctorRepository;
import com.healthtracker.repository.UserRepository;
import com.healthtracker.security.UserPrincipal;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = {"http://localhost:5173", "https://localhost:5173"}, maxAge = 3600, allowCredentials = "true")
public class AppointmentController {
    
    @Autowired
    private AppointmentRepository appointmentRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private DoctorRepository doctorRepository;

    @GetMapping
    public ResponseEntity<List<AppointmentResponse>> getUserAppointments(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User user = userRepository.findByEmail(userPrincipal.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Appointment> appointments = appointmentRepository.findByUserOrderByAppointmentDateAsc(user);
        List<AppointmentResponse> appointmentResponses = appointments.stream()
                .map(AppointmentResponse::new)
                .collect(Collectors.toList());

        return ResponseEntity.ok(appointmentResponses);
    }

    @PostMapping
    public ResponseEntity<AppointmentResponse> bookAppointment(
            @Valid @RequestBody AppointmentRequest appointmentRequest,
            Authentication authentication) {
        
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User user = userRepository.findByEmail(userPrincipal.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Doctor doctor = doctorRepository.findById(appointmentRequest.getDoctorId())
                .orElseThrow(() -> new RuntimeException("Doctor not found"));

        Appointment appointment = new Appointment(
                user,
                doctor,
                appointmentRequest.getAppointmentDate(),
                appointmentRequest.getAppointmentTime(),
                appointmentRequest.getReason()
        );

        Appointment savedAppointment = appointmentRepository.save(appointment);
        return ResponseEntity.ok(new AppointmentResponse(savedAppointment));
    }

    @GetMapping("/upcoming")
    public ResponseEntity<List<AppointmentResponse>> getUpcomingAppointments(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User user = userRepository.findByEmail(userPrincipal.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Appointment> appointments = appointmentRepository
                .findByUserAndStatusOrderByAppointmentDateAsc(user, Appointment.AppointmentStatus.UPCOMING);
        
        List<AppointmentResponse> appointmentResponses = appointments.stream()
                .map(AppointmentResponse::new)
                .collect(Collectors.toList());

        return ResponseEntity.ok(appointmentResponses);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<AppointmentResponse> updateAppointmentStatus(
            @PathVariable Long id,
            @RequestParam String status,
            Authentication authentication) {
        
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User user = userRepository.findByEmail(userPrincipal.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));

        // Verify the appointment belongs to the user
        if (!appointment.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(403).build();
        }

        try {
            appointment.setStatus(Appointment.AppointmentStatus.valueOf(status.toUpperCase()));
            Appointment updatedAppointment = appointmentRepository.save(appointment);
            return ResponseEntity.ok(new AppointmentResponse(updatedAppointment));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }
}