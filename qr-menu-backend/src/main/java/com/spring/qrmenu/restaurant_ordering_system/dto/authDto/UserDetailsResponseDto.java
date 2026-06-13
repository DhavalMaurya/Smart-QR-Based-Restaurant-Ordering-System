package com.spring.qrmenu.restaurant_ordering_system.dto.authDto;

import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.entity.type.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.RequiredArgsConstructor;

@Data
@Builder
@RequiredArgsConstructor
@AllArgsConstructor
public class UserDetailsResponseDto {
    private Long id;
    private String email;
    private String username;
    private boolean isVerified;
    private Role role;
    private RestaurantResponseDto restaurant;
}
