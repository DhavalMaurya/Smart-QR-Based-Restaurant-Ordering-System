package com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RestaurantResponseDto {
    private Long id;
    private String email;
    private String restaurantName;
    private String address;
    private String phoneNumber;
    private String description;
    private String bannerUrl;
    private String logoUrl;
    private String primaryColor;
    private String secondaryColor;
    private String backgroundColor;
    private LocalDateTime createdAt;
    // Owner (User) details
    private String ownerName;
    private String ownerEmail;
}
