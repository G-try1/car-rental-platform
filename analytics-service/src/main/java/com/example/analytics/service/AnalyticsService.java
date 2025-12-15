package com.example.analytics.service;

import com.example.analytics.dto.CarDto;
import com.example.analytics.dto.CarResponse;
import com.example.analytics.dto.RentalDto;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    private final WebClient.Builder webClientBuilder;

    public AnalyticsService(WebClient.Builder webClientBuilder) {
        this.webClientBuilder = webClientBuilder;
    }

    public Mono<Map<String, Object>> getOccupancyStats() {
        return webClientBuilder.build().get().uri("http://car-service/cars")
                .retrieve()
                .bodyToMono(CarResponse.class)
                .map(response -> response.getEmbedded().getCars())
                .map(cars -> {
                    long totalCars = cars.size();
                    long rentedCars = cars.stream().filter(car -> !car.isAvailable()).count();
                    double occupancyRate = totalCars > 0 ? (double) rentedCars / totalCars : 0.0;

                    Map<String, Object> stats = new HashMap<>();
                    stats.put("totalCars", totalCars);
                    stats.put("rentedCars", rentedCars);
                    stats.put("occupancyRate", occupancyRate);
                    return stats;
                });
    }

    public Mono<Map<String, Object>> getRevenueStats() {
        Mono<Map<Long, Double>> carPricesMono = webClientBuilder.build().get().uri("http://car-service/cars")
                .retrieve()
                .bodyToMono(CarResponse.class)
                .map(response -> response.getEmbedded().getCars())
                .map(cars -> cars.stream().collect(Collectors.toMap(CarDto::getId, CarDto::getPricePerDay)));

        Mono<List<RentalDto>> rentalsMono = webClientBuilder.build().get().uri("http://rental-service/rentals")
                .retrieve()
                .bodyToFlux(RentalDto.class)
                .collectList();

        return Mono.zip(carPricesMono, rentalsMono)
                .map(tuple -> {
                    Map<Long, Double> carPrices = tuple.getT1();
                    List<RentalDto> rentals = tuple.getT2();

                    double totalRevenue = rentals.stream().mapToDouble(rental -> {
                        Double pricePerDay = carPrices.getOrDefault(rental.getCarId(), 0.0);
                        long days = ChronoUnit.DAYS.between(rental.getStartDate(), rental.getEndDate());
                        if (days < 1) days = 1; // Minimum 1 day
                        return pricePerDay * days;
                    }).sum();

                    Map<String, Object> stats = new HashMap<>();
                    stats.put("totalRevenue", totalRevenue);
                    stats.put("totalRentals", rentals.size());
                    return stats;
                });
    }

    public Mono<Map<String, Object>> getGeneralStats() {
        return webClientBuilder.build().get().uri("http://rental-service/rentals")
                .retrieve()
                .bodyToFlux(RentalDto.class)
                .collectList()
                .map(rentals -> {
                    double avgDuration = rentals.stream()
                            .mapToLong(r -> ChronoUnit.DAYS.between(r.getStartDate(), r.getEndDate()))
                            .average()
                            .orElse(0.0);

                    Map<Long, Long> carPopularity = rentals.stream()
                            .collect(Collectors.groupingBy(RentalDto::getCarId, Collectors.counting()));
                    
                    Long mostPopularCarId = carPopularity.entrySet().stream()
                            .max(Map.Entry.comparingByValue())
                            .map(Map.Entry::getKey)
                            .orElse(null);

                    Map<String, Object> stats = new HashMap<>();
                    stats.put("averageDurationDays", avgDuration);
                    stats.put("totalRentalsCount", rentals.size());
                    stats.put("mostPopularCarId", mostPopularCarId);
                    return stats;
                });
    }
}
