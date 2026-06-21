package com.appointment.service;

import com.appointment.dto.SlotRequest;
import com.appointment.dto.SlotResponse;
import java.util.List;

public interface SlotService {
    SlotResponse createSlot(SlotRequest request);
    List<SlotResponse> getAllSlots();
    List<SlotResponse> getSlotsByDoctor(Long doctorId);
    void deleteSlot(Long id);
}
