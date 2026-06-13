package com.spring.qrmenu.restaurant_ordering_system.repository;

import com.spring.qrmenu.restaurant_ordering_system.entity.RestaurantTable;
import com.spring.qrmenu.restaurant_ordering_system.entity.type.QrType;
import org.springframework.data.jpa.repository.JpaRepository;

import javax.swing.text.html.Option;
import java.util.List;
import java.util.Optional;

public interface RestaurantTableRepository extends JpaRepository<RestaurantTable , Long> {
    boolean existsByRestaurantIdAndTableNumber(Long restaurantId, String tableNumber);
    boolean existsByRestaurantId(Long restaurantId);
    List<RestaurantTable> findByRestaurantId(Long restaurantId);
    Optional<RestaurantTable> findById(Long restaurantTableId);
    Optional<RestaurantTable> findByRestaurantIdAndTableNumber(Long restaurantTableId , String tableNumber);
//    boolean existsByRestaurantIdAndQrType(Long restaurantId, QrType type);

}
