package com.appointment.service.impl;

import com.appointment.dto.SlotRequest;
import com.appointment.dto.SlotResponse;
import com.appointment.entity.Doctor;
import com.appointment.entity.DoctorSlot;
import com.appointment.exception.ResourceNotFoundException;
import com.appointment.repository.DoctorRepository;
import com.appointment.repository.DoctorSlotRepository;
import com.appointment.service.SlotService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SlotServiceImpl implements SlotService {

    private final DoctorSlotRepository slotRepository;
    private final DoctorRepository doctorRepository;

    @Override
    public SlotResponse createSlot(SlotRequest request) {
        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found"));
        DoctorSlot slot = DoctorSlot.builder()
                .doctor(doctor)
                .availableDate(request.getAvailableDate())
                .startTime(request.getStartTime())
                .endTime(request.getEndTime())
                .status(request.getStatus())
                .build();
        slot = slotRepository.save(slot);
        return mapToResponse(slot);
    }

    @Override
    public List<SlotResponse> getAllSlots() {
        return slotRepository.findAll().stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Override
    public List<SlotResponse> getSlotsByDoctor(Long doctorId) {
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found"));
        return slotRepository.findByDoctor(doctor).stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Override
    public void deleteSlot(Long id) {
        DoctorSlot slot = slotRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Slot not found"));
        slotRepository.delete(slot);
    }

    private SlotResponse mapToResponse(DoctorSlot slot) {
        return SlotResponse.builder()
                .id(slot.getId())
                .doctorId(slot.getDoctor().getId())
                .doctorName(slot.getDoctor().getName())
                .availableDate(slot.getAvailableDate())
                .startTime(slot.getStartTime())
                .endTime(slot.getEndTime())
                .status(slot.getStatus())
                .build();
    }
}
