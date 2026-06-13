package com.spring.qrmenu.restaurant_ordering_system.repository;

import com.spring.qrmenu.restaurant_ordering_system.entity.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
    List<MenuItem> findByCategoryId (Long categoryId);
    List<MenuItem>  findByRestaurantId(Long restaurantId);
    Optional<MenuItem> findById(Long id);
    boolean existsByRestaurantIdAndItemNameIgnoreCase(Long restaurantId , String itemName);
}
