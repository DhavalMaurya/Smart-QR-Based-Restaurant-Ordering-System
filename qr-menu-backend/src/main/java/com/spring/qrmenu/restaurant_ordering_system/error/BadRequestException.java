package com.spring.qrmenu.restaurant_ordering_system.error;

public class BadRequestException extends RuntimeException {
    public BadRequestException(String message) {
        super(message);
    }
}
