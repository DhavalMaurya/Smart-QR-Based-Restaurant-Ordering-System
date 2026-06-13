package com.spring.qrmenu.restaurant_ordering_system.repository;

import com.spring.qrmenu.restaurant_ordering_system.entity.Restaurant;
import com.spring.qrmenu.restaurant_ordering_system.entity.RestaurantTable;
import com.spring.qrmenu.restaurant_ordering_system.entity.TableSession;
import com.spring.qrmenu.restaurant_ordering_system.entity.type.TableSessionStatusType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TableSessionRepository extends JpaRepository<TableSession , Long> {
    Optional<TableSession> findFirstByRestaurantAndRestaurantTableAndStatusOrderByIdDesc(
            Restaurant restaurant,
            RestaurantTable restaurantTable,
            TableSessionStatusType status
    );
    java.util.List<TableSession> findByRestaurantIdAndStatus(Long restaurantId, TableSessionStatusType status);
}
