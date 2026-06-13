package com.spring.qrmenu.restaurant_ordering_system.service;

import com.google.zxing.WriterException;
import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantTableDto.QrCodeResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantTableDto.RestaurantTableResponseDto;

import java.io.IOException;
import java.util.List;

public interface RestaurantTableService {

    RestaurantTableResponseDto addTable(Long restaurantTable , String tableNumber) throws IOException, WriterException;
    QrCodeResponseDto addTakeaway(Long restaurantId) throws IOException, WriterException;
    void deleteTable (Long restaurantTableId);
    void deleteTakeaway (Long qrId);
    List<RestaurantTableResponseDto> getAllRestaurantTable();
    QrCodeResponseDto getRestaurantTakeaway ();
}
