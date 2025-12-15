package com.example.analytics.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class RentalDto {
    private Long id;
    private Long userId;
    private Long carId;
    private LocalDate startDate;
    private LocalDate endDate;
    private String status;
}
