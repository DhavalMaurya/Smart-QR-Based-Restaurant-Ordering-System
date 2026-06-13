package com.spring.qrmenu.restaurant_ordering_system.dto.cartDto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
@Builder
public class CartResponseDto {
    private Long cartId;
    private List<CartItemResponseDto> items;
}
