package com.spring.qrmenu.restaurant_ordering_system.error;

public class DuplicateResourceException extends RuntimeException {
    public DuplicateResourceException(String message) {
        super(message);
    }
}
