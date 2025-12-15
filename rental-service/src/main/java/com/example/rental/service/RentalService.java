package com.example.rental.service;

import com.example.rental.client.CarClient;
import com.example.rental.client.CarResponse;
import com.example.rental.client.PaymentClient;
import com.example.rental.entity.Rental;
import com.example.rental.repository.RentalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.Map;

@Service
public class RentalService {

    @Autowired
    private RentalRepository rentalRepository;

    @Autowired
    private PaymentClient paymentClient;

    @Autowired
    private CarClient carClient;

    public Rental rentCar(Rental rental) {
        // 1. Check if car exists and is available
        try {
            var car = carClient.getCar(rental.getCarId());
            if (car == null || !car.available) {
                throw new RuntimeException("Car not available");
            }
        } catch (Exception e) {
            rental.setStatus("CAR_NOT_AVAILABLE");
            return rentalRepository.save(rental);
        }

        // 2. Process payment (mock amount 100.0)
        Map<String, Object> paymentPayload = new HashMap<>();
        paymentPayload.put("userId", rental.getUserId());
        paymentPayload.put("amount", 100.0);
        
        try {
            paymentClient.processPayment(paymentPayload);
            rental.setStatus("CONFIRMED");
            
            // 3. Update Car Availability
            try {
                CarResponse carToUpdate = carClient.getCar(rental.getCarId());
                if (carToUpdate != null) {
                    carToUpdate.setAvailable(false);
                    carClient.updateCar(rental.getCarId(), carToUpdate);
                }
            } catch (Exception ex) {
                // Log error but don't fail rental? Or rollback? Assuming eventual consistency or manual fix for now.
                // In a real system, this should be a distributed transaction (Saga).
                System.err.println("Failed to update car availability: " + ex.getMessage());
            }

        } catch (Exception e) {
            rental.setStatus("PAYMENT_FAILED");
        }
        
        if (rental.getStartDate() == null) rental.setStartDate(LocalDate.now());
        if (rental.getEndDate() == null) rental.setEndDate(LocalDate.now().plusDays(1));

        return rentalRepository.save(rental);
    }

    public Iterable<Rental> getAllRentals() {
        return rentalRepository.findAll();
    }
}
