package com.spring.qrmenu.restaurant_ordering_system.service;

import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.CreateRestaurantRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.CreateRestaurantResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.RestaurantResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.entity.Restaurant;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public interface RestaurantService  {

    public List<Restaurant> getAllRestaurant ();

    public CreateRestaurantResponseDto createRestaurant(CreateRestaurantRequestDto createRestaurantRequestDto);

    public RestaurantResponseDto getMyRestaurant();

    public RestaurantResponseDto updateMyRestaurant(com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.UpdateRestaurantRequestDto dto);

//    public RestaurantResponseDto updateMyRestaurant(com.spring.qrmenu.restaurant_ordering_system.dto.restaurantDto.UpdateRestaurantRequestDto dto);

    public RestaurantResponseDto updateBranding(org.springframework.web.multipart.MultipartFile banner, org.springframework.web.multipart.MultipartFile logo, String primaryColor, String secondaryColor, String backgroundColor);

    public RestaurantResponseDto getRestaurantById(Long id);
}
