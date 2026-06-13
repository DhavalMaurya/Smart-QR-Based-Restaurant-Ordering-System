package com.spring.qrmenu.restaurant_ordering_system.dto.cartDto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
@Builder
public class CartItemResponseDto {
    private Long cartItemId;
    private Long menuItemId;
    private String guestUser;
    private int quantity;
    private BigDecimal price;
    private BigDecimal totalAmount;
}
