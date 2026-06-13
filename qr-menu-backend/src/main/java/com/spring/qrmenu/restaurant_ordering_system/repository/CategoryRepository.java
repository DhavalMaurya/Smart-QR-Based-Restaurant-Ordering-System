package com.spring.qrmenu.restaurant_ordering_system.repository;

import com.spring.qrmenu.restaurant_ordering_system.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CategoryRepository extends JpaRepository<Category, Long> {
    List<Category> findByRestaurantId (Long restaurantId);
    boolean existsByRestaurantIdAndCategoryNameIgnoreCase (Long restaurantId , String categoryName);
}
