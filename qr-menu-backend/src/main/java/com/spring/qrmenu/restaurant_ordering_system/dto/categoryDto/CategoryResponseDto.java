package com.spring.qrmenu.restaurant_ordering_system.dto.categoryDto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CategoryResponseDto {
    private Long id;
    private String categoryName;
    private String description;
}
