package com.spring.qrmenu.restaurant_ordering_system.repository;

import com.spring.qrmenu.restaurant_ordering_system.entity.QrCode;
import com.spring.qrmenu.restaurant_ordering_system.entity.type.QrType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface QrCodeRepository extends JpaRepository<QrCode, Long> {
    boolean existsByRestaurantIdAndQrType(Long restaurantId, QrType type);
    Optional<QrCode> findByRestaurantId(Long restaurantId);
    Optional<QrCode> findByRestaurantIdAndQrType(Long restaurantId, QrType type);

}
