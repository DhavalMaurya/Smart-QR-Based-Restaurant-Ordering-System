package com.spring.qrmenu.restaurant_ordering_system.dto.authDto;

import com.spring.qrmenu.restaurant_ordering_system.entity.type.Role;
import lombok.*;

@Data
@AllArgsConstructor
@RequiredArgsConstructor
@Builder
public class LoginResponseDto {
    private String token;
    private String type;
    private String email;
    private Role role;
}
