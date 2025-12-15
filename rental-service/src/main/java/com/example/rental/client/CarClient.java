package com.example.rental.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;



@FeignClient(name = "car-service")
public interface CarClient {
    @GetMapping("/cars/{id}")
    CarResponse getCar(@PathVariable("id") Long id);

    @PutMapping("/cars/{id}")
    void updateCar(@PathVariable("id") Long id, @RequestBody CarResponse car);
}
