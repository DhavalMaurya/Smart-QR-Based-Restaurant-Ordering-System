package com.spring.qrmenu.restaurant_ordering_system.controller;

import com.spring.qrmenu.restaurant_ordering_system.dto.ApiResponse;
import com.spring.qrmenu.restaurant_ordering_system.dto.orderDto.OrderResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.orderDto.PlaceOrderRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.service.RestaurantOrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/orders")
public class OrderController {

    private final RestaurantOrderService restaurantOrderService;

    // Public endpoint for customers to place a dine-in order
    @PostMapping("/public/place")
    public ResponseEntity<ApiResponse<OrderResponseDto>> placeOrder(@Valid @RequestBody PlaceOrderRequestDto requestDto) {
        OrderResponseDto responseDto = restaurantOrderService.placeOrder(requestDto);
        
        ApiResponse<OrderResponseDto> response = ApiResponse.<OrderResponseDto>builder()
                .success(true)
                .message("Order placed successfully")
                .status(HttpStatus.CREATED.value())
                .data(responseDto)
                .build();
                
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // Public endpoint for customers to place a takeaway order
    @PostMapping("/public/takeaway")
    public ResponseEntity<ApiResponse<OrderResponseDto>> placeTakeawayOrder(@Valid @RequestBody com.spring.qrmenu.restaurant_ordering_system.dto.orderDto.PlaceTakeawayOrderRequestDto requestDto) {
        OrderResponseDto responseDto = restaurantOrderService.placeTakeawayOrder(requestDto);
        
        ApiResponse<OrderResponseDto> response = ApiResponse.<OrderResponseDto>builder()
                .success(true)
                .message("Takeaway order placed successfully")
                .status(HttpStatus.CREATED.value())
                .data(responseDto)
                .build();
                
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // Protected endpoint for owners to get active orders
    @GetMapping("/active/{restaurantId}")
    public ResponseEntity<ApiResponse<List<OrderResponseDto>>> getActiveOrders(@PathVariable Long restaurantId) {
        List<OrderResponseDto> responseDtoList = restaurantOrderService.getActiveOrders(restaurantId);

        ApiResponse<List<OrderResponseDto>> response = ApiResponse.<List<OrderResponseDto>>builder()
                .success(true)
                .message("Fetched active orders")
                .status(HttpStatus.OK.value())
                .data(responseDtoList)
                .build();

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @PutMapping("/{orderId}/status")
    public ResponseEntity<ApiResponse<OrderResponseDto>> updateOrderStatus(
            @PathVariable Long orderId,
            @RequestParam com.spring.qrmenu.restaurant_ordering_system.entity.type.Status status) {
        
        OrderResponseDto responseDto = restaurantOrderService.updateOrderStatus(orderId, status);

        ApiResponse<OrderResponseDto> response = ApiResponse.<OrderResponseDto>builder()
                .success(true)
                .message("Order status updated successfully")
                .status(HttpStatus.OK.value())
                .data(responseDto)
                .build();

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    // Public endpoint for customers to view all orders from their session
    @GetMapping("/public/session/{sessionId}")
    public ResponseEntity<ApiResponse<List<OrderResponseDto>>> getOrdersBySession(@PathVariable Long sessionId) {
        List<OrderResponseDto> orders = restaurantOrderService.getOrdersBySession(sessionId);

        ApiResponse<List<OrderResponseDto>> response = ApiResponse.<List<OrderResponseDto>>builder()
                .success(true)
                .message("Fetched session orders")
                .status(HttpStatus.OK.value())
                .data(orders)
                .build();

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    // Public endpoint for customers to view past orders across sessions using guestId
    @GetMapping("/public/past/{restaurantId}/{guestId}")
    public ResponseEntity<ApiResponse<List<OrderResponseDto>>> getPastOrders(
            @PathVariable Long restaurantId, 
            @PathVariable String guestId) {
        List<OrderResponseDto> orders = restaurantOrderService.getPastOrders(restaurantId, guestId);

        ApiResponse<List<OrderResponseDto>> response = ApiResponse.<List<OrderResponseDto>>builder()
                .success(true)
                .message("Fetched past orders")
                .status(HttpStatus.OK.value())
                .data(orders)
                .build();

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    // Protected endpoint for owners to get full order history with optional date filter
    @GetMapping("/history/{restaurantId}")
    public ResponseEntity<ApiResponse<List<OrderResponseDto>>> getOrderHistory(
            @PathVariable Long restaurantId,
            @RequestParam(required = false) String from,
            @RequestParam(required = false) String to) {

        List<OrderResponseDto> orders = restaurantOrderService.getOrderHistory(restaurantId, from, to);

        ApiResponse<List<OrderResponseDto>> response = ApiResponse.<List<OrderResponseDto>>builder()
                .success(true)
                .message("Fetched order history")
                .status(HttpStatus.OK.value())
                .data(orders)
                .build();

        return new ResponseEntity<>(response, HttpStatus.OK);
    }
}
