package com.spring.qrmenu.restaurant_ordering_system.dto.menuItemDto;

import com.spring.qrmenu.restaurant_ordering_system.entity.type.MealType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.*;

import java.math.BigDecimal;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class EditMenuItemRequestDto {
    @NotNull(message = "Item ID is required")
    private Long id;

    @NotBlank(message = "Item name is required")
    private String itemName;

    @NotNull(message = "Price is required")
    @Positive(message = "Price must be greater than zero")
    private BigDecimal price;

    @NotNull(message = "Meal type is required")
    private MealType mealType;

    @NotNull(message = "Category ID is required")
    private Long categoryId;

    @NotBlank(message = "Description is required")
    private String description;
}
