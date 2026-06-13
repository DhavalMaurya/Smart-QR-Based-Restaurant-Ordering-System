package com.spring.qrmenu.restaurant_ordering_system.dto.authDto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ForgotPasswordDto {

    @NotBlank(message = "Forgot password token is required")
    private String token;

    @NotBlank(message = "Password is required")
    private String password;

}
