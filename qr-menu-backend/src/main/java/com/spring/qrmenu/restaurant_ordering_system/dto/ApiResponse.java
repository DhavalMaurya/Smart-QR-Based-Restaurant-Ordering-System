package com.spring.qrmenu.restaurant_ordering_system.dto;

import lombok.*;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ApiResponse<T> {
    private boolean success;
    private String message;
    private int status;
    private LocalDateTime timestamp = LocalDateTime.now();
    private T data;
    private String error = null;
}
