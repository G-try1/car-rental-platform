package com.example.rental.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

// A simple DTO for payment
class PaymentRequest {
    public Long userId;
    public Double amount;
    public String status;

    public PaymentRequest(Long userId, Double amount) {
        this.userId = userId;
        this.amount = amount;
    }
}

@FeignClient(name = "payment-service")
public interface PaymentClient {
    @PostMapping("/payments")
    Object processPayment(@RequestBody Object payment);
}
