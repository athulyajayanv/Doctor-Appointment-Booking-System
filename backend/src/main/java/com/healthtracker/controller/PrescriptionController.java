package com.healthtracker.controller;

import com.healthtracker.dto.PrescriptionResponse;
import com.healthtracker.entity.Prescription;
import com.healthtracker.entity.User;
import com.healthtracker.repository.PrescriptionRepository;
import com.healthtracker.repository.UserRepository;
import com.healthtracker.security.UserPrincipal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/prescriptions")
@CrossOrigin(origins = {"http://localhost:5173", "https://localhost:5173"}, maxAge = 3600, allowCredentials = "true")
public class PrescriptionController {
    
    @Autowired
    private PrescriptionRepository prescriptionRepository;
    
    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<PrescriptionResponse>> getUserPrescriptions(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User user = userRepository.findByEmail(userPrincipal.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Prescription> prescriptions = prescriptionRepository.findByUserOrderByPrescriptionDateDesc(user);
        List<PrescriptionResponse> prescriptionResponses = prescriptions.stream()
                .map(PrescriptionResponse::new)
                .collect(Collectors.toList());

        return ResponseEntity.ok(prescriptionResponses);
    }

    @GetMapping("/search")
    public ResponseEntity<List<PrescriptionResponse>> searchPrescriptions(
            @RequestParam String term,
            Authentication authentication) {
        
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User user = userRepository.findByEmail(userPrincipal.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Prescription> prescriptions = prescriptionRepository.findByUserAndSearchTerm(user, term);
        List<PrescriptionResponse> prescriptionResponses = prescriptions.stream()
                .map(PrescriptionResponse::new)
                .collect(Collectors.toList());

        return ResponseEntity.ok(prescriptionResponses);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PrescriptionResponse> getPrescriptionById(
            @PathVariable Long id,
            Authentication authentication) {
        
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        User user = userRepository.findByEmail(userPrincipal.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Prescription prescription = prescriptionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Prescription not found"));

        // Verify the prescription belongs to the user
        if (!prescription.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(403).build();
        }

        return ResponseEntity.ok(new PrescriptionResponse(prescription));
    }
}