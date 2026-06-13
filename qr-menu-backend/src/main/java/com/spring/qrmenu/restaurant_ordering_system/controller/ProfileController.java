package com.spring.qrmenu.restaurant_ordering_system.controller;

import com.spring.qrmenu.restaurant_ordering_system.dto.ApiResponse;
import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.ChangePasswordRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.UserDetailsResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.service.implementation.ProfileServiceImpl;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequiredArgsConstructor
@RequestMapping("/profile")
public class ProfileController {

    private final ProfileServiceImpl profileService;

    @GetMapping
    public ResponseEntity<ApiResponse<UserDetailsResponseDto>> getUserDetails() {
        UserDetailsResponseDto userDetailsResponseDto = profileService.getUserDetailsFromJwt();

        ApiResponse<UserDetailsResponseDto> response = ApiResponse
                .<UserDetailsResponseDto>builder()
                .success(true)
                .status(HttpStatus.OK.value())
                .message("User details fetch successfully")
                .data(userDetailsResponseDto)
                .timestamp(LocalDateTime.now())
                .build();

        return ResponseEntity.ok(response);
    }

    @PostMapping("/change-password")
    public ResponseEntity<ApiResponse<Void>> changePassword(
            @Valid @RequestBody ChangePasswordRequestDto dto) {

        profileService.changePassword(dto);

        ApiResponse<Void> response = ApiResponse.<Void>builder()
                .success(true)
                .status(HttpStatus.OK.value())
                .message("Password changed successfully")
                .data(null)
                .timestamp(LocalDateTime.now())
                .build();

        return ResponseEntity.ok(response);
    }
}
