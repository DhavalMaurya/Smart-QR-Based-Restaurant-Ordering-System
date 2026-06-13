package com.spring.qrmenu.restaurant_ordering_system.dto.categoryDto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AddCategoryRequestDto {

    @NotBlank(message = "Category name is required")
    private String name;

    private String description;
}
