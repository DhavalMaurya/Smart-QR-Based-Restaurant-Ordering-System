package com.spring.qrmenu.restaurant_ordering_system.repository;

import com.spring.qrmenu.restaurant_ordering_system.entity.MenuCart;
import com.spring.qrmenu.restaurant_ordering_system.entity.TableSession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface MenuCartRepository extends JpaRepository <MenuCart , Long> {
    Optional<MenuCart> findById(Long menuCartId);
    Optional<MenuCart> findByTableSession (TableSession tableSession);
}
