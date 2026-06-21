package com.appointment.service;

import com.appointment.dto.PatientRequest;
import com.appointment.dto.PatientResponse;
import java.util.List;

public interface PatientService {
    PatientResponse createPatient(PatientRequest request);
    List<PatientResponse> getAllPatients();
    PatientResponse getPatientById(Long id);
    PatientResponse updatePatient(Long id, PatientRequest request);
    void deletePatient(Long id);
}
