package com.appointment.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DoctorResponse {
    private Long id;
    private String name;
    private String specialization;
    private Integer experience;
    private String phone;
    private String email;
    private String qualification;
    private Double consultationFee;
}
