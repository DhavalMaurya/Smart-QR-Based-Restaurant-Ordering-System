package com.spring.qrmenu.restaurant_ordering_system.dto.restaurantTableDto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.RequiredArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@RequiredArgsConstructor
public class RestaurantTableResponseDto {
    private Long id;
    private String tableNumber;
    private QrCodeResponseDto qrCode;
}
