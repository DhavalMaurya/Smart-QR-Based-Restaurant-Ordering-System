package com.spring.qrmenu.restaurant_ordering_system.service.implementation;

import com.spring.qrmenu.restaurant_ordering_system.config.CustomUserDetails;
import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.ChangePasswordRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.UserDetailsResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.entity.Restaurant;
import com.spring.qrmenu.restaurant_ordering_system.entity.User;
import com.spring.qrmenu.restaurant_ordering_system.error.BadRequestException;
import com.spring.qrmenu.restaurant_ordering_system.error.ResourceNotFoundException;
import com.spring.qrmenu.restaurant_ordering_system.repository.RestaurantRepository;
import com.spring.qrmenu.restaurant_ordering_system.repository.UserRepository;
import com.spring.qrmenu.restaurant_ordering_system.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ProfileServiceImpl implements ProfileService {

    private final UserRepository userRepository;
    private final RestaurantRepository restaurantRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public UserDetailsResponseDto getUserDetailsFromJwt() {

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        if(authentication == null){
            throw new BadRequestException("Invalid token");
        }

        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();

        if(userDetails == null){
            throw  new BadRequestException("User details Not fetch from the token , try again");
        }

        User user = userRepository.findByEmail(userDetails.getUsername()).orElseThrow(() -> new ResourceNotFoundException("User Not Found"));

//        Restaurant restaurant = restaurantRepository.findById(user.getRestaurant().getId()).orElse(null);
        Restaurant restaurant = user.getRestaurant();

        if (restaurant == null) {
            return UserDetailsResponseDto
                    .builder()
                    .id(user.getId())
                    .email(user.getEmail())
                    .username(user.getUsername())
                    .isVerified(user.getIsVerified())
                    .restaurant(null)
                    .build();
        }
        return UserDetailsResponseDto
                .builder()
                .id(user.getId())
                .email(user.getEmail())
                .username(user.getUsername())
                .isVerified(user.getIsVerified())
                .restaurant(
                        RestaurantResponseDto
                                .builder()
                                .id(restaurant.getId())
                                .email(restaurant.getEmail())
                                .restaurantName(restaurant.getRestaurantName())
                                .address(restaurant.getAddress())
                                .phoneNumber(restaurant.getPhoneNumber())
                                .description(restaurant.getDescription())
                                .bannerUrl(restaurant.getBannerUrl())
                                .logoUrl(restaurant.getLogoUrl())
                                .primaryColor(restaurant.getPrimaryColor())
                                .secondaryColor(restaurant.getSecondaryColor())
                                .backgroundColor(restaurant.getBackgroundColor())
                                .createdAt(restaurant.getCreatedAt())
                                .ownerName(user.getUsername())
                                .ownerEmail(user.getEmail())
                                .build())
                .build();

    }

    @Override
    @Transactional
    public void changePassword(ChangePasswordRequestDto dto) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // 1. Verify the current password matches
        if (!passwordEncoder.matches(dto.getCurrentPassword(), user.getPassword())) {
            throw new BadRequestException("Current password is incorrect");
        }

        // 2. New password and confirm password must match
        if (!dto.getNewPassword().equals(dto.getConfirmPassword())) {
            throw new BadRequestException("New password and confirm password do not match");
        }

        // 3. New password must differ from the old one
        if (passwordEncoder.matches(dto.getNewPassword(), user.getPassword())) {
            throw new BadRequestException("New password must be different from the current password");
        }

        user.setPassword(passwordEncoder.encode(dto.getNewPassword()));
        userRepository.save(user);
    }
}
