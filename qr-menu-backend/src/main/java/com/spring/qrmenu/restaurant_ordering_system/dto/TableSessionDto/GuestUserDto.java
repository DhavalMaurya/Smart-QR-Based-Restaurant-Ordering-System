package com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.RequiredArgsConstructor;

@Data
@RequiredArgsConstructor
@AllArgsConstructor
@Builder
public class GuestUserDto {
    Long GuestId;
    String displayName;
}
