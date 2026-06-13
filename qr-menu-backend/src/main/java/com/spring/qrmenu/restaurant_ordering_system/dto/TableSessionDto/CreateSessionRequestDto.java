package com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.RequiredArgsConstructor;

@Data
@RequiredArgsConstructor
public class CreateSessionRequestDto {
    @NotNull(message = "Restaurant ID is required")
    Long restaurantId;

    @NotBlank(message = "Table number is required")
    String tableNumber;

    @NotBlank(message = "Guest ID is required")
    String guestId;

    @NotBlank(message = "Guest name is required")
    String guestName;
}
