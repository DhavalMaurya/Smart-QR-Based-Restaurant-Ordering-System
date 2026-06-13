package com.spring.qrmenu.restaurant_ordering_system.service;

import com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto.CreateSessionRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto.TableSessionDto;

import java.util.List;
import com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto.SessionBillDto;

public interface TableSessionService {
    TableSessionDto createTableSession(CreateSessionRequestDto createSessionRequestDto);
    List<TableSessionDto> getActiveSessions(Long restaurantId);
    SessionBillDto generateBill(Long sessionId);
    void closeSession(Long sessionId);
}
