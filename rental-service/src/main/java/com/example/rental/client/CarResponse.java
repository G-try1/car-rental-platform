package com.example.rental.client;

public class CarResponse {
    public Long id;
    public String make;
    public String model;
    public boolean available;
    public Double pricePerDay;
    
    public void setAvailable(boolean available) {
        this.available = available;
    }
}
