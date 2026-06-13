package com.spring.qrmenu.restaurant_ordering_system.service;

import com.spring.qrmenu.restaurant_ordering_system.dto.categoryDto.AddCategoryRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.categoryDto.CategoryResponseDto;

import java.util.List;

public interface CategoryService {
     public CategoryResponseDto createCategory (AddCategoryRequestDto addCategoryRequestDto);
     public List<CategoryResponseDto> getAllCategoriesOfRestaurant ();
}
