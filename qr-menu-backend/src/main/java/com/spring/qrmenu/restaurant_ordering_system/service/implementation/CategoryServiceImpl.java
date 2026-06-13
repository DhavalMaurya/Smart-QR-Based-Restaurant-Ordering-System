package com.spring.qrmenu.restaurant_ordering_system.service.implementation;

import com.spring.qrmenu.restaurant_ordering_system.config.CustomUserDetails;
import com.spring.qrmenu.restaurant_ordering_system.dto.categoryDto.AddCategoryRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.categoryDto.CategoryResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.entity.Category;
import com.spring.qrmenu.restaurant_ordering_system.entity.Restaurant;
import com.spring.qrmenu.restaurant_ordering_system.error.DuplicateResourceException;
import com.spring.qrmenu.restaurant_ordering_system.error.ResourceNotFoundException;
import com.spring.qrmenu.restaurant_ordering_system.repository.CategoryRepository;
import com.spring.qrmenu.restaurant_ordering_system.repository.RestaurantRepository;
import com.spring.qrmenu.restaurant_ordering_system.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {

    private final RestaurantRepository restaurantRepository;
    private final CategoryRepository categoryRepository;


    @Override
    public CategoryResponseDto createCategory(AddCategoryRequestDto addCategoryRequestDto) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        CustomUserDetails userDetails = (CustomUserDetails) Objects.requireNonNull(authentication).getPrincipal();

        Long restaurantId = userDetails.getRestaurantId();

        Restaurant restaurant = restaurantRepository.findById(restaurantId).orElseThrow(() -> new ResourceNotFoundException("Restaurant Not found to add Category "));

        if(categoryRepository.existsByRestaurantIdAndCategoryNameIgnoreCase(restaurantId , addCategoryRequestDto.getName().trim())){
            throw new DuplicateResourceException("Category Already exists with this name");
        }



        Category category = Category.builder()
                .categoryName(addCategoryRequestDto.getName().trim())
                .restaurant(restaurant)
                .description(addCategoryRequestDto.getDescription())
                .build();

        restaurant.getCategories().add(category);
        categoryRepository.save(category);

        return CategoryResponseDto
                .builder()
                .description(category.getDescription())
                .categoryName(category.getCategoryName())
                .id(category.getId())
                .build();

    }

    @Override
    public List<CategoryResponseDto> getAllCategoriesOfRestaurant() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        CustomUserDetails userDetails = (CustomUserDetails) Objects.requireNonNull(authentication).getPrincipal();

        Long restaurantId = userDetails.getRestaurantId();
        List<Category> categories = categoryRepository.findByRestaurantId(restaurantId);
        List<CategoryResponseDto> responseDtos = categories
                .stream()
                .map(category -> CategoryResponseDto
                        .builder()
                        .id(category.getId())
                        .categoryName(category.getCategoryName())
                        .description(category.getDescription())
                        .build())
                .toList();
        return responseDtos;

    }
}
