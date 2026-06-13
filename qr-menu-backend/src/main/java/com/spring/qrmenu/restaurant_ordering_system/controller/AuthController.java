package com.spring.qrmenu.restaurant_ordering_system.controller;

import com.spring.qrmenu.restaurant_ordering_system.dto.ApiResponse;
import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.ForgotPasswordDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.LoginResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.LoginRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.SignUpRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.service.AuthService;
import jakarta.mail.MessagingException;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequiredArgsConstructor
@CrossOrigin
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/signUp")
    public ResponseEntity<ApiResponse<Void>> signUp(@Valid @RequestBody SignUpRequestDto signUpRequestDto) throws MessagingException {
        authService.signUp(signUpRequestDto);

        ApiResponse<Void> response = ApiResponse.<Void>builder()
                .success(true)
                .message("User registered successfully , Please verify your email ")
                .status(HttpStatus.CREATED.value())
                .data(null)
                .timestamp(LocalDateTime.now())
                .build();

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponseDto>> login(@Valid @RequestBody LoginRequestDto loginRequestDto) {

        LoginResponseDto loginResponseDto = authService.login(loginRequestDto);
        ApiResponse<LoginResponseDto> response = ApiResponse
                .<LoginResponseDto>builder()
                .success(true)
                .message("User Login Successfully").data(loginResponseDto)
                .status(HttpStatus.OK.value())
                .timestamp(LocalDateTime.now())
                .build();

        return ResponseEntity.ok(response);
    }

    @PostMapping("/verify-email/{token}")
    public ResponseEntity<ApiResponse<Void>> verifyEmail(@PathVariable String token) {
        authService.verifyEmail(token);

        ApiResponse<Void> response = ApiResponse.<Void>builder()
                .success(true)
                .message("Email verified , registration successful")
                .status(HttpStatus.OK.value())
                .data(null)
                .timestamp(LocalDateTime.now())
                .build();

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @PostMapping("/forgot-password/{email}")
    public ResponseEntity<ApiResponse<Void>> sendForgotPasswordToken  (@PathVariable String email)throws MessagingException{

        authService.forgotPassword(email);
        ApiResponse<Void> response = ApiResponse.<Void>builder()
                .success(true)
                .message("Password reset link sent successfully , check your mail")
                .status(HttpStatus.OK.value())
                .data(null)
                .timestamp(LocalDateTime.now())
                .build();

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @PostMapping("/reset-password")
    public ResponseEntity<ApiResponse<Void>> resetPassword (@Valid @RequestBody ForgotPasswordDto forgotPasswordDto) {
        authService.resetPassword(forgotPasswordDto);

        ApiResponse<Void> response = ApiResponse.<Void>builder()
                .success(true)
                .message("Password reset successfully")
                .status(HttpStatus.OK.value())
                .data(null)
                .timestamp(LocalDateTime.now())
                .build();

        return new ResponseEntity<>(response, HttpStatus.OK);
    }
}
