package com.spring.qrmenu.restaurant_ordering_system.controller;

import com.spring.qrmenu.restaurant_ordering_system.dto.ApiResponse;
import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.CreateRestaurantRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.CreateRestaurantResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.service.RestaurantService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/restaurants")
@RequiredArgsConstructor
public class RestaurantController {

    private final RestaurantService restaurantService;

    @PostMapping
    public ResponseEntity<ApiResponse<CreateRestaurantResponseDto>> createRestaurant(
            @Valid @RequestBody CreateRestaurantRequestDto createRestaurantRequestDto) {
        System.out.println("Inside controller");
        CreateRestaurantResponseDto createRestaurantResponseDto = restaurantService
                .createRestaurant(createRestaurantRequestDto);

        ApiResponse<CreateRestaurantResponseDto> response = ApiResponse.<CreateRestaurantResponseDto>builder()
                .success(true)
                .message("Restaurant Register Successfully")
                .status(HttpStatus.CREATED.value())
                .data(createRestaurantResponseDto).build();
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto>> getMyRestaurant() {
        var data = restaurantService.getMyRestaurant();
        return ResponseEntity.ok(ApiResponse.<com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto>builder()
                .success(true).message("Restaurant fetched").status(200).data(data).build());
    }

    @PutMapping("/me")
    public ResponseEntity<ApiResponse<com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto>> updateMyRestaurant(
            @Valid @RequestBody com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.UpdateRestaurantRequestDto dto) {
        var data = restaurantService.updateMyRestaurant(dto);
        return ResponseEntity.ok(ApiResponse.<com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto>builder()
                .success(true).message("Restaurant updated successfully").status(200).data(data).build());
    }

    @PostMapping(value = "/me/branding", consumes = org.springframework.http.MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto>> updateBranding(
            @RequestParam(value = "banner", required = false) org.springframework.web.multipart.MultipartFile banner,
            @RequestParam(value = "logo", required = false) org.springframework.web.multipart.MultipartFile logo,
            @RequestParam(value = "primaryColor", required = false) String primaryColor,
            @RequestParam(value = "secondaryColor", required = false) String secondaryColor,
            @RequestParam(value = "backgroundColor", required = false) String backgroundColor) {
        
        var data = restaurantService.updateBranding(banner, logo, primaryColor, secondaryColor, backgroundColor);
        return ResponseEntity.ok(ApiResponse.<com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto>builder()
                .success(true).message("Branding updated successfully").status(200).data(data).build());
    }

    @GetMapping("/public/{restaurantId}")
    public ResponseEntity<ApiResponse<com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto>> getPublicRestaurant(@PathVariable Long restaurantId) {
        var restaurant = restaurantService.getRestaurantById(restaurantId);
        return ResponseEntity.ok(ApiResponse.<com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto>builder()
                .success(true).message("Restaurant fetched successfully").status(200).data(restaurant).build());
    }
}
