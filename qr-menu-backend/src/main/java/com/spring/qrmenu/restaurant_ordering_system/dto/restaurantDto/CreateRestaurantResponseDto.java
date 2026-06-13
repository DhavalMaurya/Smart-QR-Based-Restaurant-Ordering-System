package com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.RequiredArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@RequiredArgsConstructor

public class CreateRestaurantResponseDto {

    private Long id;
    private String restaurantEmail;
    private String restaurantName;
    private String restaurantAddress;
    private String token;

}
