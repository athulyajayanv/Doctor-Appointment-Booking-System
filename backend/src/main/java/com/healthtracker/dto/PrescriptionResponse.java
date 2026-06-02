package com.healthtracker.dto;

import com.healthtracker.entity.Medication;
import com.healthtracker.entity.Prescription;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

public class PrescriptionResponse {
    private Long id;
    private String doctorName;
    private LocalDate date;
    private String diagnosis;
    private String notes;
    private List<MedicationResponse> medications;

    // Constructors
    public PrescriptionResponse() {}

    public PrescriptionResponse(Prescription prescription) {
        this.id = prescription.getId();
        this.doctorName = prescription.getDoctorName();
        this.date = prescription.getPrescriptionDate();
        this.diagnosis = prescription.getDiagnosis();
        this.notes = prescription.getNotes();
        this.medications = prescription.getMedications().stream()
                .map(MedicationResponse::new)
                .collect(Collectors.toList());
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getDoctorName() { return doctorName; }
    public void setDoctorName(String doctorName) { this.doctorName = doctorName; }

    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }

    public String getDiagnosis() { return diagnosis; }
    public void setDiagnosis(String diagnosis) { this.diagnosis = diagnosis; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public List<MedicationResponse> getMedications() { return medications; }
    public void setMedications(List<MedicationResponse> medications) { this.medications = medications; }

    public static class MedicationResponse {
        private Long id;
        private String name;
        private String dosage;
        private String frequency;
        private String duration;
        private String instructions;

        public MedicationResponse() {}

        public MedicationResponse(Medication medication) {
            this.id = medication.getId();
            this.name = medication.getName();
            this.dosage = medication.getDosage();
            this.frequency = medication.getFrequency();
            this.duration = medication.getDuration();
            this.instructions = medication.getInstructions();
        }

        // Getters and Setters
        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }

        public String getDosage() { return dosage; }
        public void setDosage(String dosage) { this.dosage = dosage; }

        public String getFrequency() { return frequency; }
        public void setFrequency(String frequency) { this.frequency = frequency; }

        public String getDuration() { return duration; }
        public void setDuration(String duration) { this.duration = duration; }

        public String getInstructions() { return instructions; }
        public void setInstructions(String instructions) { this.instructions = instructions; }
    }
}