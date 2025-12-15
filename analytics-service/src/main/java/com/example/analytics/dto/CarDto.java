package com.example.analytics.dto;

import lombok.Data;

@Data
public class CarDto {
    private Long id;
    private String make;
    private String model;
    private Double pricePerDay;
    private boolean available;
}
