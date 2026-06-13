package com.spring.qrmenu.restaurant_ordering_system.error;

public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException (String message){
        super(message);
    }
}
