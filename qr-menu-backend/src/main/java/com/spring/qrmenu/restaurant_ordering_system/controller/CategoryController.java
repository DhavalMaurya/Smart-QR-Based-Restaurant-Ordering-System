package com.spring.qrmenu.restaurant_ordering_system.controller;

import com.spring.qrmenu.restaurant_ordering_system.dto.ApiResponse;
import com.spring.qrmenu.restaurant_ordering_system.dto.categoryDto.AddCategoryRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.categoryDto.CategoryResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.service.CategoryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/restaurants/category")
@RequiredArgsConstructor
public class CategoryController {

    public final CategoryService categoryService;

    @PostMapping
    public ResponseEntity<ApiResponse<CategoryResponseDto>> addCategory(
            @Valid @RequestBody AddCategoryRequestDto addCategoryRequestDto) {

        CategoryResponseDto categoryResponseDto = categoryService.createCategory(addCategoryRequestDto);
        ApiResponse<CategoryResponseDto> response = ApiResponse.<CategoryResponseDto>builder()
                .success(true)
                .message("Category created successfully")
                .status(HttpStatus.CREATED.value())
                .data(categoryResponseDto)
                .timestamp(LocalDateTime.now())
                .build();

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<CategoryResponseDto>>> getAllCategoryByRestaurant() {
        List<CategoryResponseDto> categoryResponseDtos = categoryService.getAllCategoriesOfRestaurant();

        ApiResponse<List<CategoryResponseDto>> response = ApiResponse
                .<List<CategoryResponseDto>>builder()
                .success(true)
                .message("Successfully fetch all categories")
                .status(HttpStatus.OK.value())
                .timestamp(LocalDateTime.now())
                .data(categoryResponseDtos)
                .build();

        return new ResponseEntity<>(response, HttpStatus.OK);
    }
}
