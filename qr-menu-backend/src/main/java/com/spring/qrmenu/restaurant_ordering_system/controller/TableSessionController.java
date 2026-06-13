package com.spring.qrmenu.restaurant_ordering_system.controller;

import com.spring.qrmenu.restaurant_ordering_system.dto.ApiResponse;
import com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto.CreateSessionRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto.TableSessionDto;
import jakarta.validation.Valid;
import com.spring.qrmenu.restaurant_ordering_system.service.TableSessionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/session")
public class TableSessionController {

    private final TableSessionService tableSessionService;
    private final SimpMessagingTemplate messagingTemplate;

    @PostMapping("/join")
    public ResponseEntity<ApiResponse<TableSessionDto>> createTableSession(@Valid @RequestBody CreateSessionRequestDto createSessionRequestDto) {

        TableSessionDto response = tableSessionService.createTableSession(createSessionRequestDto);
        messagingTemplate.convertAndSend("/topic/session/" + response.getTableSessionId(), response.getGuestUsers());
        ApiResponse<TableSessionDto> apiResponse = ApiResponse
                .<TableSessionDto>builder()
                .success(true)
                .message("Successfully joined session")
                .status(HttpStatus.OK.value())
                .data(response)
                .build();

        return new ResponseEntity<>(apiResponse, HttpStatus.OK);
    }

    @GetMapping("/restaurant/{restaurantId}/active")
    public ResponseEntity<ApiResponse<java.util.List<TableSessionDto>>> getActiveSessions(@org.springframework.web.bind.annotation.PathVariable Long restaurantId) {
        java.util.List<TableSessionDto> sessions = tableSessionService.getActiveSessions(restaurantId);
        ApiResponse<java.util.List<TableSessionDto>> apiResponse = ApiResponse
                .<java.util.List<TableSessionDto>>builder()
                .success(true)
                .message("Fetched active sessions")
                .status(HttpStatus.OK.value())
                .data(sessions)
                .build();
        return new ResponseEntity<>(apiResponse, HttpStatus.OK);
    }

    @GetMapping("/{sessionId}/bill")
    public ResponseEntity<ApiResponse<com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto.SessionBillDto>> generateBill(@org.springframework.web.bind.annotation.PathVariable Long sessionId) {
        com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto.SessionBillDto bill = tableSessionService.generateBill(sessionId);
        ApiResponse<com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto.SessionBillDto> apiResponse = ApiResponse
                .<com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto.SessionBillDto>builder()
                .success(true)
                .message("Bill generated successfully")
                .status(HttpStatus.OK.value())
                .data(bill)
                .build();
        return new ResponseEntity<>(apiResponse, HttpStatus.OK);
    }

    @PostMapping("/{sessionId}/close")
    public ResponseEntity<ApiResponse<String>> closeSession(@org.springframework.web.bind.annotation.PathVariable Long sessionId) {
        tableSessionService.closeSession(sessionId);
        ApiResponse<String> apiResponse = ApiResponse
                .<String>builder()
                .success(true)
                .message("Session closed successfully")
                .status(HttpStatus.OK.value())
                .data(null)
                .build();
        return new ResponseEntity<>(apiResponse, HttpStatus.OK);
    }
}
