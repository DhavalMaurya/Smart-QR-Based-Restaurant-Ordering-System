package com.spring.qrmenu.restaurant_ordering_system.security;

import com.spring.qrmenu.restaurant_ordering_system.entity.User;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Component
public class JWTUtil {

    private final String SECRET = "your-very-long-secret-key-with-at-least-64-characters-1234567890-abcdefghij";
    private final SecretKey key = Keys.hmacShaKeyFor(SECRET.getBytes());

    public String generateToken(User user) {

        Map<String, Object> claims = new HashMap<>();

        claims.put("userId", user.getId());
        claims.put("role", user.getRole().name());

        if (user.getRestaurant() != null) {
            claims.put("restaurantId", user.getRestaurant().getId());
        }else{
            claims.put("restaurantId", null);
        }

        return Jwts.builder()
                .claims(claims)
                .subject(user.getEmail())
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + 86400000))
                .signWith(key)
                .compact();
    }

    public Claims extractAllClaims(String token) {
        return Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    public String getUsername (String token){
        return extractAllClaims(token).getSubject();
    }

    public Long getRestaurantId (String token) {return extractAllClaims(token).get("restaurantId" , Long.class);}

    public boolean isTokenExpire (String token) {
        return extractAllClaims(token).getExpiration().before(new Date());
    }

    public boolean validateToken (String token , UserDetails userDetails) {
            final String username = this.getUsername(token);
            return  (username.equals(userDetails.getUsername()) && !isTokenExpire(token));
    }
}
