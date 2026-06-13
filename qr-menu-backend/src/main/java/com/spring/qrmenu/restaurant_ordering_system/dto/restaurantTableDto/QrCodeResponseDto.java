package com.spring.qrmenu.restaurant_ordering_system.dto.restaurantTableDto;

import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.entity.type.QrType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.RequiredArgsConstructor;

import java.time.LocalDateTime;

@Builder
@Data
@RequiredArgsConstructor
@AllArgsConstructor
public class QrCodeResponseDto {
    private Long id;
    private QrType qrType;
    private String menuUrl;
    private String qrCodeUrl;
    private LocalDateTime createdAt;
}
