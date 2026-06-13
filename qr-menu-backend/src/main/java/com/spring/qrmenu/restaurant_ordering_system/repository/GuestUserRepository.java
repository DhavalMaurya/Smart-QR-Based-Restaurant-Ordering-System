package com.spring.qrmenu.restaurant_ordering_system.repository;

import com.spring.qrmenu.restaurant_ordering_system.entity.GuestUser;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface GuestUserRepository extends JpaRepository<GuestUser , Long> {

    Optional<GuestUser> findByGuestId(String guestId);
//    Optional<GuestUser> findByUid(String)
}
