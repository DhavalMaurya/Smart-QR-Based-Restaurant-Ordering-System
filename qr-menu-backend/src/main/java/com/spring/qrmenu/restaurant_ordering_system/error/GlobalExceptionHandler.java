package com.spring.qrmenu.restaurant_ordering_system.error;

import com.spring.qrmenu.restaurant_ordering_system.dto.ApiResponse;
import jakarta.mail.MessagingException;
import org.apache.http.annotation.Experimental;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiResponse<?>> resourceNotFoundExceptionHandler(ResourceNotFoundException ex) {
        return buildResponse(HttpStatus.NOT_FOUND, ex.getLocalizedMessage(), ex.getMessage());
    }

    @ExceptionHandler(BadRequestException.class)

    public ResponseEntity<ApiResponse<?>> badRequestExceptionHandler(BadRequestException ex) {
        return buildResponse(HttpStatus.BAD_REQUEST, ex.getLocalizedMessage(), ex.getMessage());
    }

    @ExceptionHandler(DuplicateResourceException.class)
    public ResponseEntity<ApiResponse<?>> duplicateResourcesExceptionHandler(DuplicateResourceException ex) {
        return buildResponse(HttpStatus.CONFLICT, ex.getLocalizedMessage(), ex.getMessage());
    }

    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<ApiResponse<?>> badCredentialsExceptionHandler(BadCredentialsException ex) {
        return buildResponse(HttpStatus.UNAUTHORIZED, ex.getLocalizedMessage(), ex.getMessage());
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiResponse<?>> methodArgumentNotValidExceptionHandler(MethodArgumentNotValidException ex) {
        return buildResponse(HttpStatus.BAD_REQUEST, ex.getBindingResult().getAllErrors().get(0).getDefaultMessage(), "Validation Failed");
    }

    @ExceptionHandler(org.springframework.dao.DataIntegrityViolationException.class)
    public ResponseEntity<ApiResponse<?>> dataIntegrityViolationExceptionHandler(org.springframework.dao.DataIntegrityViolationException ex) {
        return buildResponse(HttpStatus.CONFLICT, "Database constraint violation occurred. Please check your data.", ex.getMostSpecificCause().getMessage());
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse<?>> generalExceptionHandler(Exception ex) {
        return buildResponse(HttpStatus.INTERNAL_SERVER_ERROR, ex.getLocalizedMessage(), ex.getMessage());
    }

    @ExceptionHandler(MessagingException.class)
    public ResponseEntity<ApiResponse<?>> generalExceptionHandler(MessagingException ex) {
        return buildResponse(HttpStatus.INTERNAL_SERVER_ERROR, ex.getLocalizedMessage(), ex.getMessage());
    }

    // Common Response Builder
    private ResponseEntity<ApiResponse<?>> buildResponse(HttpStatus status, String localMessage ,String message) {

        ApiResponse<?> response = ApiResponse.builder()
                .success(false)
                .message(localMessage)
                .status(status.value())
                .timestamp(LocalDateTime.now())
                .data(null)
                .error(message)
                .build();

        return new ResponseEntity<>(response, status);
    }
}