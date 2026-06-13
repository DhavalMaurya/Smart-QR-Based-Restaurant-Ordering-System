package com.spring.qrmenu.restaurant_ordering_system.dto.orderDto;

import com.spring.qrmenu.restaurant_ordering_system.entity.type.Status;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class OrderResponseDto {
    private Long orderId;
    private String tableNumber;
    private String itemsSummary;
    private BigDecimal totalAmount;
    private Status status;
    private LocalDateTime createdAt;
    private List<OrderItemResponseDto> items;
    private com.spring.qrmenu.restaurant_ordering_system.entity.type.OrderType orderType;
    private String customerName;
}
