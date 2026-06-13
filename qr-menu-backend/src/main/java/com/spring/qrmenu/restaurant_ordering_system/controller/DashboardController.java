package com.spring.qrmenu.restaurant_ordering_system.controller;

import com.spring.qrmenu.restaurant_ordering_system.dto.ApiResponse;
import com.spring.qrmenu.restaurant_ordering_system.dto.dashboard.DashboardStatsDto;
import com.spring.qrmenu.restaurant_ordering_system.service.RestaurantOrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/dashboard")
public class DashboardController {

    private final RestaurantOrderService restaurantOrderService;

    @GetMapping("/stats/{restaurantId}")
    public ResponseEntity<ApiResponse<DashboardStatsDto>> getDashboardStats(@PathVariable Long restaurantId) {
        DashboardStatsDto stats = restaurantOrderService.getDashboardStats(restaurantId);

        ApiResponse<DashboardStatsDto> response = ApiResponse.<DashboardStatsDto>builder()
                .success(true)
                .message("Fetched dashboard stats successfully")
                .status(HttpStatus.OK.value())
                .data(stats)
                .build();

        return new ResponseEntity<>(response, HttpStatus.OK);
    }
}
