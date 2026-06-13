package com.spring.qrmenu.restaurant_ordering_system.error;

public class BadCredentialsException extends RuntimeException {
    public BadCredentialsException(String message) {
        super(message);
    }
}
