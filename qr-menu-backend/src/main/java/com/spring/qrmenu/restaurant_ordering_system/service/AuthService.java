package com.spring.qrmenu.restaurant_ordering_system.service;

import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.ForgotPasswordDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.LoginResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.LoginRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.authDto.SignUpRequestDto;
import jakarta.mail.MessagingException;


public interface AuthService {

    void signUp(SignUpRequestDto requestDto) throws MessagingException;

    LoginResponseDto login(LoginRequestDto requestDto);

    void verifyEmail (String token);

    void forgotPassword(String email) throws MessagingException;

    void resetPassword(ForgotPasswordDto forgotPasswordDto);
}
