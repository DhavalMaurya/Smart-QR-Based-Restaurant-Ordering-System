package com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.RequiredArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@RequiredArgsConstructor
@AllArgsConstructor
@Builder
public class TableSessionDto {
    Long tableSessionId;
    Long cartId;
    String tableNumber;
    List<GuestUserDto> guestUsers;
    LocalDateTime createdAt;
    // Enriched fields for dashboard
    Integer orderCount;
    BigDecimal totalBill;
    LocalDateTime lastOrderAt;
}
