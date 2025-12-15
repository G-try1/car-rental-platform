package com.example.payment.service;

import com.example.payment.entity.Payment;
import com.example.payment.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.HashMap;
import java.util.Map;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    private final WebClient webClient;
    private final String simulationUrl;

    public PaymentService(WebClient.Builder webClientBuilder, @Value("${payment.simulation.url}") String simulationUrl) {
        this.webClient = webClientBuilder.build();
        this.simulationUrl = simulationUrl;
    }

    public Payment processPayment(Payment payment) {
        // 1. Prepare Payment Payload for Simulation
        Map<String, Object> paymentPayload = new HashMap<>();
        paymentPayload.put("intent", "sale");
        paymentPayload.put("currency", "USD");
        paymentPayload.put("amount", payment.getAmount());
        paymentPayload.put("description", "Rental Payment User " + payment.getUserId());
        paymentPayload.put("source", "payment-service");

        try {
            // 2. Call Simulation API (WebClient)
            // Using .block() here to keep the service synchronous as per existing architecture
            String key = webClient.post()
                    .uri(simulationUrl)
                    .bodyValue(paymentPayload)
                    .retrieve()
                    .bodyToMono(String.class)
                    .block(); // Blocking call

            // 3. Update Payment Status
            // Assuming successful call means payment is created/processed
            payment.setStatus("PROCESSED_VIA_WEBCLIENT_" + (key != null ? key.hashCode() : "OK"));

        } catch (Exception e) {
            e.printStackTrace();
            payment.setStatus("PAYMENT_FAILED: " + e.getMessage());
        }

        return paymentRepository.save(payment);
    }

    public Payment getPayment(Long id) {
        return paymentRepository.findById(id).orElseThrow(() -> new RuntimeException("Payment not found"));
    }
}
