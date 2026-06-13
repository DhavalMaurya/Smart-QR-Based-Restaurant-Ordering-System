package com.spring.qrmenu.restaurant_ordering_system.repository;

import com.spring.qrmenu.restaurant_ordering_system.entity.CartItem;
import com.spring.qrmenu.restaurant_ordering_system.entity.MenuCart;
import com.spring.qrmenu.restaurant_ordering_system.entity.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CartItemRepository extends JpaRepository <CartItem , Long> {

    Optional<CartItem> findById(Long cartItemId);
    Optional<CartItem> findByMenuCartAndMenuItem(MenuCart menuCart , MenuItem menuItem);
}
