package com.spring.qrmenu.restaurant_ordering_system.service;

import com.spring.qrmenu.restaurant_ordering_system.dto.cartDto.AddCartItemRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.cartDto.CartResponseDto;

public interface MenuCartService {

    void addCartItem(AddCartItemRequestDto addCartItemRequestDto);
    void removeItem(Long cartItemId);
    void decreaseQuantity(Long cartItemId);
    CartResponseDto getCart(Long menuCartId);
}
