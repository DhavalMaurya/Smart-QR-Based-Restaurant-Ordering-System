package com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class BillItemDto {
    private Long menuItemId;
    private String itemName;
    private int quantity;
    private BigDecimal price;
    private BigDecimal totalAmount;
}
