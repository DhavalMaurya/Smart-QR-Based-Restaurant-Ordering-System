package com.spring.qrmenu.restaurant_ordering_system.controller;

import com.google.zxing.WriterException;
import com.spring.qrmenu.restaurant_ordering_system.dto.ApiResponse;
import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantTableDto.QrCodeResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantTableDto.RestaurantTableResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.service.RestaurantTableService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/restaurants")
@RequiredArgsConstructor
public class RestaurantTableController {

    private final RestaurantTableService restaurantTableService;

    @PostMapping("/{restaurantId}/table/{tableNumber}")
    public ResponseEntity<ApiResponse<RestaurantTableResponseDto>> createTable (
            @PathVariable Long restaurantId,
            @PathVariable String tableNumber) throws IOException, WriterException {

        RestaurantTableResponseDto restaurantTableResponseDto =  restaurantTableService.addTable(restaurantId , tableNumber);

        ApiResponse<RestaurantTableResponseDto> response = ApiResponse
                .<RestaurantTableResponseDto>builder()
                .success(true)
                .status(HttpStatus.CREATED.value())
                .message("Table and its Qr Code generated successfully")
                .data(restaurantTableResponseDto)
                .build();

        return new ResponseEntity<>(response , HttpStatus.CREATED);
    }

    @PostMapping("/{restaurantId}/takeaway")
    public ResponseEntity<ApiResponse<QrCodeResponseDto>>createTakeaway (@PathVariable Long restaurantId) throws IOException, WriterException {

        QrCodeResponseDto qrCodeResponseDto =restaurantTableService.addTakeaway(restaurantId);
        ApiResponse<QrCodeResponseDto> response = ApiResponse
                .<QrCodeResponseDto>builder()
                .success(true)
                .status(HttpStatus.CREATED.value())
                .message("Take Way Qr Code generated successfully")
                .data(qrCodeResponseDto)
                .build();

        return new ResponseEntity<>(response , HttpStatus.CREATED);
    }

    @DeleteMapping("/table/{restaurantTableId}")
    public ResponseEntity<ApiResponse<Void>> deleteTable (@PathVariable Long restaurantTableId) {
        restaurantTableService.deleteTable(restaurantTableId);

        ApiResponse<Void> response = ApiResponse
                .<Void>builder()
                .success(true)
                .status(HttpStatus.OK.value())
                .message("Restaurant Table delete successfully")
                .data(null)
                .build();

        return new ResponseEntity<>(response , HttpStatus.OK);

    }

    @DeleteMapping("/takeaway/{qrId}")
    public ResponseEntity<ApiResponse<Void>> deleteTakeaway(@PathVariable Long qrId) {
        restaurantTableService.deleteTakeaway(qrId);

        ApiResponse<Void> response = ApiResponse
                .<Void>builder()
                .success(true)
                .status(HttpStatus.OK.value())
                .message("Restaurant takeaway delete successfully")
                .data(null)
                .build();

        return new ResponseEntity<>(response , HttpStatus.OK);

    }

    @GetMapping("/tables")
    public ResponseEntity<ApiResponse<List<RestaurantTableResponseDto>>> getAllTables () {
        List<RestaurantTableResponseDto> restaurantTableResponseDtos = restaurantTableService.getAllRestaurantTable();

        ApiResponse<List<RestaurantTableResponseDto>> response = ApiResponse
                .<List<RestaurantTableResponseDto>>builder()
                .success(true)
                .status(HttpStatus.OK.value())
                .message("Restaurant table fetch successfully")
                .data(restaurantTableResponseDtos)
                .build();

        return new ResponseEntity<>(response , HttpStatus.OK);
    }

    @GetMapping("/takeaway")
    public ResponseEntity<ApiResponse<QrCodeResponseDto>> getRestaurantTakeaway () {

        QrCodeResponseDto takeaway = restaurantTableService.getRestaurantTakeaway();

        ApiResponse<QrCodeResponseDto> response = ApiResponse
                .<QrCodeResponseDto>builder()
                .success(true)
                .status(HttpStatus.OK.value())
                .message("Restaurant takeaway fetch successfully")
                .data(takeaway)
                .build();

        return new ResponseEntity<>(response , HttpStatus.OK);
    }

}
