package com.spring.qrmenu.restaurant_ordering_system.dto.menuItemDto;

import com.spring.qrmenu.restaurant_ordering_system.entity.type.MealType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class AddMenuItemRequestDto {

    @NotNull(message = "Category ID is required")
    private Long categoryId;

    @NotBlank(message = "Item name is required")
    private String itemName;

    @NotNull(message = "Price is required")
    @Positive(message = "Price must be greater than zero")
    private BigDecimal price;

    @NotBlank(message = "Item description is required")
    private String description;

    @NotNull(message = "Meal Type is required")
    private MealType mealType;
}
