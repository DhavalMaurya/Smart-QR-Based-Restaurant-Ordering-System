package com.spring.qrmenu.restaurant_ordering_system.dto.dashboard;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class DashboardStatsDto {
    private BigDecimal todaysRevenue;
    private long todaysOrders;
    private long pendingOrders;
    private long activeTables;
}
