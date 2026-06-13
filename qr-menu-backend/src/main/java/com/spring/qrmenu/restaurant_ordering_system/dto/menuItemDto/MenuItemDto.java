package com.spring.qrmenu.restaurant_ordering_system.dto.menuItemDto;

import com.spring.qrmenu.restaurant_ordering_system.dto.categoryDto.CategoryResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.entity.type.MealType;
import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
public class MenuItemDto {
    private Long id;
    private String itemName;
    private BigDecimal price;
    private MealType mealType;
    private CategoryResponseDto category;
    private String description;
    private String imageUrl;
    private Boolean isAvailable;
    private LocalDateTime createdAt;
}
