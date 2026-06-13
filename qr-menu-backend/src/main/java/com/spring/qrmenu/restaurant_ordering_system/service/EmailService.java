package com.spring.qrmenu.restaurant_ordering_system.service;

import jakarta.mail.MessagingException;

import java.util.Map;

public interface EmailService {
    void sendVerificationMail(String to , String subject ,String body ,  Map<String , Object> variables) throws MessagingException;
}
