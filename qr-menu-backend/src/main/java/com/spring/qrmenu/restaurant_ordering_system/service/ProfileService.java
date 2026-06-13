package com.spring.qrmenu.restaurant_ordering_system.service;

import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.UserDetailsResponseDto;

public interface ProfileService {
     UserDetailsResponseDto getUserDetailsFromJwt();
     void changePassword(com.spring.qrmenu.restaurant_ordering_system.dto.authDto.ChangePasswordRequestDto dto);
}
