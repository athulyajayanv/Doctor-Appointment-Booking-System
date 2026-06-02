package com.healthtracker.repository;

import com.healthtracker.entity.Prescription;
import com.healthtracker.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PrescriptionRepository extends JpaRepository<Prescription, Long> {
    List<Prescription> findByUserOrderByPrescriptionDateDesc(User user);
    
    @Query("SELECT p FROM Prescription p WHERE p.user = :user AND " +
           "(LOWER(p.doctorName) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(p.diagnosis) LIKE LOWER(CONCAT('%', :searchTerm, '%')))")
    List<Prescription> findByUserAndSearchTerm(@Param("user") User user, @Param("searchTerm") String searchTerm);
}