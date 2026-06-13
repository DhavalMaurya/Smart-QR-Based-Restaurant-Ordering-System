package com.spring.qrmenu.restaurant_ordering_system.repository;

import com.spring.qrmenu.restaurant_ordering_system.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email) ;
}
