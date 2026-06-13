package com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto;

import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.UserDetailsResponseDto;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CreateRestaurantRequestDto {

    @NotBlank(message = "Restaurant email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Restaurant name is required")
    private String restaurantName;

    @NotBlank(message = "Address is required")
    private String address;

    private UserDetailsResponseDto userDetailsResponseDto;
}
