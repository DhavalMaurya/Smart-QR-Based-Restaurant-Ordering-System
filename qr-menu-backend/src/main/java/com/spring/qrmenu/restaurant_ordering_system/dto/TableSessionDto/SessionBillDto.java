package com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class SessionBillDto {
    private Long tableSessionId;
    private String tableNumber;
    private List<BillItemDto> items;
    private BigDecimal grandTotal;
}
