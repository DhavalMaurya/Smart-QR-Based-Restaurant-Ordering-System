package com.spring.qrmenu.restaurant_ordering_system.repository;

import com.spring.qrmenu.restaurant_ordering_system.entity.RestaurantOrder;
import org.springframework.data.jpa.repository.JpaRepository;

import com.spring.qrmenu.restaurant_ordering_system.entity.type.Status;
import java.time.LocalDateTime;
import java.util.List;

public interface RestaurantOrderRepository extends JpaRepository<RestaurantOrder, Long> {
    List<RestaurantOrder> findByRestaurantIdAndStatusNotIn(Long restaurantId, List<Status> statuses);
    List<RestaurantOrder> findByTableSessionId(Long tableSessionId);
    List<RestaurantOrder> findByRestaurantIdAndGuestIdOrderByCreatedAtDesc(Long restaurantId, String guestId);
    List<RestaurantOrder> findByRestaurantIdAndCreatedAtBetweenOrderByCreatedAtDesc(Long restaurantId, LocalDateTime from, LocalDateTime to);
    List<RestaurantOrder> findByRestaurantIdOrderByCreatedAtDesc(Long restaurantId);
}
