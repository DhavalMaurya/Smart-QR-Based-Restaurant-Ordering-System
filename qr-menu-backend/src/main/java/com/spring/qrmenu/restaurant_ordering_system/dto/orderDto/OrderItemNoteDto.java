package com.spring.qrmenu.restaurant_ordering_system.dto.orderDto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class OrderItemNoteDto {
    private Long cartItemId;
    private String description;
}
