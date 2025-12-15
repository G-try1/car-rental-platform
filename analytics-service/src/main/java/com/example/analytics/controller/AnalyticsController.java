package com.example.analytics.controller;

import com.example.analytics.service.AnalyticsService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Mono;

import java.util.Map;

@RestController
@RequestMapping("/analytics")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping("/occupancy")
    public Mono<Map<String, Object>> getOccupancy() {
        return analyticsService.getOccupancyStats();
    }

    @GetMapping("/revenue")
    public Mono<Map<String, Object>> getRevenue() {
        return analyticsService.getRevenueStats();
    }

    @GetMapping("/stats")
    public Mono<Map<String, Object>> getStats() {
        return analyticsService.getGeneralStats();
    }
}
