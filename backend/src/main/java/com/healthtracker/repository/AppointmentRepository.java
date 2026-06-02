package com.healthtracker.repository;

import com.healthtracker.entity.Appointment;
import com.healthtracker.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByUserOrderByAppointmentDateAsc(User user);
    List<Appointment> findByUserAndStatusOrderByAppointmentDateAsc(User user, Appointment.AppointmentStatus status);
    List<Appointment> findByUserAndAppointmentDateAfterOrderByAppointmentDateAsc(User user, LocalDate date);
}