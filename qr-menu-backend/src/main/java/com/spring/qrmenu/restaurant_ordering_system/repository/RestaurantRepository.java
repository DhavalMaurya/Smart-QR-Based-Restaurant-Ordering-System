package com.spring.qrmenu.restaurant_ordering_system.repository;

import com.spring.qrmenu.restaurant_ordering_system.entity.Restaurant;
import org.jspecify.annotations.NullMarked;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {
    @Override
    @NullMarked
    Optional<Restaurant> findById(Long id);
}
