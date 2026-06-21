package com.appointment.dto;

import com.appointment.util.AppointmentStatus;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AppointmentResponse {
    private Long id;
    private Long patientId;
    private String patientName;
    private Long doctorId;
    private String doctorName;
    private Long slotId;
    private String slotDate;
    private String slotStartTime;
    private String slotEndTime;
    private LocalDate appointmentDate;
    private AppointmentStatus status;
    private LocalDateTime createdAt;
}
