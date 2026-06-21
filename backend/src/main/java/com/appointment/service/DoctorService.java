package com.appointment.service;

import com.appointment.dto.DoctorRequest;
import com.appointment.dto.DoctorResponse;
import java.util.List;

public interface DoctorService {
    DoctorResponse createDoctor(DoctorRequest request);
    List<DoctorResponse> getAllDoctors();
    DoctorResponse getDoctorById(Long id);
    DoctorResponse updateDoctor(Long id, DoctorRequest request);
    void deleteDoctor(Long id);
    List<DoctorResponse> searchDoctors(String query);
}
