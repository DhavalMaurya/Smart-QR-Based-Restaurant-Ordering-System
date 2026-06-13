package com.spring.qrmenu.restaurant_ordering_system.service;

import com.spring.qrmenu.restaurant_ordering_system.dto.orderDto.OrderResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.orderDto.PlaceOrderRequestDto;

import java.util.List;

import com.spring.qrmenu.restaurant_ordering_system.entity.type.Status;
import com.spring.qrmenu.restaurant_ordering_system.dto.dashboard.DashboardStatsDto;

public interface RestaurantOrderService {
    OrderResponseDto placeOrder(PlaceOrderRequestDto requestDto);
    List<OrderResponseDto> getActiveOrders(Long restaurantId);
    OrderResponseDto updateOrderStatus(Long orderId, Status newStatus);
    DashboardStatsDto getDashboardStats(Long restaurantId);
    OrderResponseDto placeTakeawayOrder(com.spring.qrmenu.restaurant_ordering_system.dto.orderDto.PlaceTakeawayOrderRequestDto requestDto);
    List<OrderResponseDto> getOrdersBySession(Long tableSessionId);
    List<OrderResponseDto> getPastOrders(Long restaurantId, String guestId);
    List<OrderResponseDto> getOrderHistory(Long restaurantId, String from, String to);
}
