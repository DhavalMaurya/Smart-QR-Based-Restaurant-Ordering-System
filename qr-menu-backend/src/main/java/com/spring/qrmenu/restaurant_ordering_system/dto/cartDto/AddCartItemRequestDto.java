package com.spring.qrmenu.restaurant_ordering_system.dto.cartDto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@RequiredArgsConstructor
@AllArgsConstructor
@Builder
public class AddCartItemRequestDto {
    @NotNull(message = "Menu Item ID is required")
    private Long menuItemId;
    
    private String guestUserUid;
    private Long menuCartId;
    private String user;
    
    @Min(value = 1, message = "Quantity must be at least 1")
    private int quantity;
}
