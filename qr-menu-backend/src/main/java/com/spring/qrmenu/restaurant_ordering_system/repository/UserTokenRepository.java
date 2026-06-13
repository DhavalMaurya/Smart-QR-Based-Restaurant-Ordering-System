package com.spring.qrmenu.restaurant_ordering_system.repository;

import com.spring.qrmenu.restaurant_ordering_system.entity.User;
import com.spring.qrmenu.restaurant_ordering_system.entity.UserToken;
import com.spring.qrmenu.restaurant_ordering_system.entity.type.TokenType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserTokenRepository extends JpaRepository<UserToken , Long> {

    Optional<UserToken> findByTokenAndTokenType(
            String token,
            TokenType tokenType
    );

    void deleteByUserAndTokenType(User user, TokenType tokenType);

}
