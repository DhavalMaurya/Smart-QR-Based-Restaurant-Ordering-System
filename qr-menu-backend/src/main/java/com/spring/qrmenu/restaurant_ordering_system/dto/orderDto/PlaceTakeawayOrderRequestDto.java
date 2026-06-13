package com.spring.qrmenu.restaurant_ordering_system.dto.orderDto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class PlaceTakeawayOrderRequestDto {
    @NotNull(message = "Restaurant ID is required")
    private Long restaurantId;

    @NotBlank(message = "Customer name is required")
    private String customerName;

    @NotBlank(message = "Guest ID is required")
    private String guestId;

    @NotEmpty(message = "Takeaway items cannot be empty")
    private List<TakeawayItemDto> items;
}
