package com.appointment.repository;

import com.appointment.entity.DoctorSlot;
import com.appointment.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DoctorSlotRepository extends JpaRepository<DoctorSlot, Long> {
    List<DoctorSlot> findByDoctor(Doctor doctor);
    List<DoctorSlot> findByStatus(String status);
}
