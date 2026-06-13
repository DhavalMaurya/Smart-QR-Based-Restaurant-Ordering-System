package com.spring.qrmenu.restaurant_ordering_system.dto.orderDto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class OrderItemResponseDto {
    private Long id;
    private String itemName;
    private Integer quantity;
    private BigDecimal price;
    private BigDecimal totalAmount;
    private String description;
}
