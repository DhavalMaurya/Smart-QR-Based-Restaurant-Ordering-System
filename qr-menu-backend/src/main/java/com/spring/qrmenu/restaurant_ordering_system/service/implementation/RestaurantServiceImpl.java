package com.spring.qrmenu.restaurant_ordering_system.service.implementation;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.spring.qrmenu.restaurant_ordering_system.config.CustomUserDetails;
import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.CreateRestaurantRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.CreateRestaurantResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.entity.Restaurant;
import com.spring.qrmenu.restaurant_ordering_system.entity.User;
import com.spring.qrmenu.restaurant_ordering_system.error.DuplicateResourceException;
import com.spring.qrmenu.restaurant_ordering_system.error.ResourceNotFoundException;
import com.spring.qrmenu.restaurant_ordering_system.repository.RestaurantRepository;
import com.spring.qrmenu.restaurant_ordering_system.repository.UserRepository;
import com.spring.qrmenu.restaurant_ordering_system.security.JWTUtil;
import com.spring.qrmenu.restaurant_ordering_system.service.RestaurantService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class RestaurantServiceImpl implements RestaurantService {

    private final RestaurantRepository restaurantRepository;
    private final UserRepository userRepository;
    private final JWTUtil jwtUtil;
    private final Cloudinary cloudinary;

    @Override
    public List<Restaurant> getAllRestaurant() {
        return restaurantRepository.findAll();
    }

    @Override
    @Transactional
    public CreateRestaurantResponseDto createRestaurant(CreateRestaurantRequestDto createRestaurantRequestDto) {

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        String email = userDetails.getUsername();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with this email : " + email));

        if (user.getRestaurant() != null) {
            throw new DuplicateResourceException("User already owns a restaurant");
        }

        Restaurant restaurant = Restaurant.builder()
                .email(createRestaurantRequestDto.getEmail())
                .restaurantName(createRestaurantRequestDto.getRestaurantName())
                .address(createRestaurantRequestDto.getAddress())
                .build();

        restaurant.setUser(user);
        user.setRestaurant(restaurant);

        Restaurant savedRestaurant = restaurantRepository.save(restaurant);
        userRepository.save(user);

        String newToken = jwtUtil.generateToken(user);

        return CreateRestaurantResponseDto.builder()
                .id(savedRestaurant.getId())
                .restaurantEmail(savedRestaurant.getEmail())
                .restaurantName(savedRestaurant.getRestaurantName())
                .restaurantAddress(savedRestaurant.getAddress())
                .token(newToken)
                .build();
    }

    // ── Helper: get authenticated user's restaurant ──────────────────────────
    private User getAuthenticatedUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        return userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    private RestaurantResponseDto toResponseDto(Restaurant r) {
        return com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto.builder()
                .id(r.getId())
                .email(r.getEmail())
                .restaurantName(r.getRestaurantName())
                .address(r.getAddress())
                .phoneNumber(r.getPhoneNumber())
                .description(r.getDescription())
                .bannerUrl(r.getBannerUrl())
                .logoUrl(r.getLogoUrl())
                .primaryColor(r.getPrimaryColor())
                .secondaryColor(r.getSecondaryColor())
                .backgroundColor(r.getBackgroundColor())
                .createdAt(r.getCreatedAt())
                .ownerName(r.getUser() != null ? r.getUser().getUsername() : null)
                .ownerEmail(r.getUser() != null ? r.getUser().getEmail() : null)
                .build();
    }

    @Override
    public com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto getMyRestaurant() {
        User user = getAuthenticatedUser();
        Restaurant restaurant = user.getRestaurant();
        if (restaurant == null) {
            throw new ResourceNotFoundException("No restaurant found for this user");
        }
        return toResponseDto(restaurant);
    }

    @Override
    @Transactional
    public com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto updateMyRestaurant(
            com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.UpdateRestaurantRequestDto dto) {
        User user = getAuthenticatedUser();
        Restaurant restaurant = user.getRestaurant();
        if (restaurant == null) {
            throw new ResourceNotFoundException("No restaurant found for this user");
        }

        if (dto.getRestaurantName() != null && !dto.getRestaurantName().isBlank()) {
            restaurant.setRestaurantName(dto.getRestaurantName());
        }
        if (dto.getAddress() != null) restaurant.setAddress(dto.getAddress());
        if (dto.getPhoneNumber() != null) restaurant.setPhoneNumber(dto.getPhoneNumber());
        if (dto.getDescription() != null) restaurant.setDescription(dto.getDescription());
        if (dto.getEmail() != null) restaurant.setEmail(dto.getEmail());

        Restaurant saved = restaurantRepository.save(restaurant);
        return toResponseDto(saved);
    }

    @Override
    @Transactional
    public com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto updateBranding(MultipartFile banner, MultipartFile logo, String primaryColor, String secondaryColor, String backgroundColor) {
        User user = getAuthenticatedUser();
        Restaurant restaurant = user.getRestaurant();
        if (restaurant == null) {
            throw new ResourceNotFoundException("No restaurant found for this user");
        }

        try {
            if (banner != null && !banner.isEmpty()) {
                Map options = ObjectUtils.asMap("folder", "qrmenu/restaurant/banner");
                Map uploadResult = cloudinary.uploader().upload(banner.getBytes(), options);
                restaurant.setBannerUrl((String) uploadResult.get("url"));
            }

            if (logo != null && !logo.isEmpty()) {
                Map options = ObjectUtils.asMap("folder", "qrmenu/restaurant/logo");
                Map uploadResult = cloudinary.uploader().upload(logo.getBytes(), options);
                restaurant.setLogoUrl((String) uploadResult.get("url"));
            }
        } catch (IOException e) {
            throw new RuntimeException("Error uploading images to Cloudinary", e);
        }

        // If color fields are empty string, set them to null in DB to fall back to default
        if (primaryColor != null) restaurant.setPrimaryColor(primaryColor.isBlank() ? null : primaryColor);
        if (secondaryColor != null) restaurant.setSecondaryColor(secondaryColor.isBlank() ? null : secondaryColor);
        if (backgroundColor != null) restaurant.setBackgroundColor(backgroundColor.isBlank() ? null : backgroundColor);

        Restaurant saved = restaurantRepository.save(restaurant);
        return toResponseDto(saved);
    }

    @Override
    public com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto getRestaurantById(Long id) {
        Restaurant r = restaurantRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Restaurant not found"));
        return toResponseDto(r);
    }
}
