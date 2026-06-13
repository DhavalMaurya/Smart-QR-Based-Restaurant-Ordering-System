package com.spring.qrmenu.restaurant_ordering_system.service.implementation;

import com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto.CreateSessionRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto.GuestUserDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto.TableSessionDto;
import com.spring.qrmenu.restaurant_ordering_system.entity.*;
import com.spring.qrmenu.restaurant_ordering_system.entity.type.TableSessionStatusType;
import com.spring.qrmenu.restaurant_ordering_system.error.BadRequestException;
import com.spring.qrmenu.restaurant_ordering_system.error.ResourceNotFoundException;
import com.spring.qrmenu.restaurant_ordering_system.repository.*;
import com.spring.qrmenu.restaurant_ordering_system.service.TableSessionService;
import com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto.BillItemDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto.SessionBillDto;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class TableSessionServiceImpl implements TableSessionService {

    private final RestaurantTableRepository restaurantTableRepository;
    private final RestaurantRepository restaurantRepository;
    private final GuestUserRepository guestUserRepository;
    private final TableSessionRepository tableSessionRepository;
    private final MenuCartRepository menuCartRepository;
    private final RestaurantOrderRepository restaurantOrderRepository;
    private final SimpMessagingTemplate messagingTemplate;

    @Override
    @Transactional
    public TableSessionDto createTableSession(CreateSessionRequestDto createSessionRequestDto) {

        Restaurant restaurant = restaurantRepository.findById(createSessionRequestDto.getRestaurantId()).orElseThrow(() -> new ResourceNotFoundException("Restaurant Not Found"));

        //fetch restaurant table
        RestaurantTable restaurantTable = restaurantTableRepository.findByRestaurantIdAndTableNumber(createSessionRequestDto.getRestaurantId(),createSessionRequestDto.getTableNumber()).orElseThrow(() -> new ResourceNotFoundException("Table Not Found"));

        //validate the table match with restaurant
        if (!restaurantTable.getRestaurant().getId().equals(restaurant.getId())) {
            throw new BadRequestException("Table does not belong to restaurant");
        }

        //Find guest or create new and Add user in session
        GuestUser guestUser = guestUserRepository.findByGuestId(createSessionRequestDto.getGuestId()).orElseGet(() -> {
            GuestUser newGuest = GuestUser.builder()
                    .guestId(createSessionRequestDto.getGuestId())
                    .displayName(createSessionRequestDto.getGuestName())
                    .restaurant(restaurant)
                    .build();
            return (GuestUser) guestUserRepository.save(newGuest);
        });

        TableSession tableSessionExist = tableSessionRepository.findFirstByRestaurantAndRestaurantTableAndStatusOrderByIdDesc(restaurant, restaurantTable, TableSessionStatusType.ACTIVE).orElse(null);

        if (tableSessionExist != null) {
            if (!tableSessionExist.getGuestUsers().contains(guestUser)) {
                tableSessionExist.getGuestUsers().add(guestUser);
            }
            tableSessionRepository.save(tableSessionExist);

            MenuCart menuCart = menuCartRepository.findByTableSession(tableSessionExist).orElseThrow(()-> new ResourceNotFoundException("Cart not found for this session id"));

            return TableSessionDto.builder().guestUsers(tableSessionExist.getGuestUsers().stream().map(
                    guest -> GuestUserDto.builder()
                            .GuestId(guest.getId())
                            .displayName(guest.getDisplayName())
                            .build()
            ).toList())
                    .tableNumber(tableSessionExist.getRestaurantTable().getTableNumber())
                    .tableSessionId(tableSessionExist.getId())
                    .cartId(menuCart.getId())
                    .createdAt(tableSessionExist.getCreatedAt())
                    .build();
        }

        //create the session
        TableSession tableSession = TableSession.builder()
                .restaurant(restaurant)
                .restaurantTable(restaurantTable)
                .status(TableSessionStatusType.ACTIVE)
                .build();

        tableSession.getGuestUsers().add(guestUser);
        tableSessionRepository.save(tableSession);

        //create the cart for that session
        MenuCart menuCart = MenuCart
                .builder()
                .tableSession(tableSession)
                .build();

        menuCartRepository.save(menuCart);

        return TableSessionDto.builder()
                .guestUsers(tableSession.getGuestUsers().stream().map(
                        guest -> GuestUserDto.builder()
                                .GuestId(guest.getId())
                                .displayName(guest.getDisplayName())
                                .build()
                ).toList())
                .tableSessionId(tableSession.getId())
                .cartId(menuCart.getId())
                .tableNumber(restaurantTable.getTableNumber())
                .createdAt(tableSession.getCreatedAt())
                .build();

    }

    @Override
    public List<TableSessionDto> getActiveSessions(Long restaurantId) {
        List<TableSession> sessions = tableSessionRepository.findByRestaurantIdAndStatus(restaurantId, TableSessionStatusType.ACTIVE);

        return sessions.stream().map(session -> {
            MenuCart menuCart = menuCartRepository.findByTableSession(session).orElse(null);

            // Compute enriched fields from orders
            List<RestaurantOrder> orders = restaurantOrderRepository.findByTableSessionId(session.getId());
            int orderCount = orders.size();

            BigDecimal totalBill = orders.stream()
                    .filter(o -> o.getStatus() != com.spring.qrmenu.restaurant_ordering_system.entity.type.Status.CANCELLED)
                    .flatMap(o -> o.getOrderItems().stream())
                    .map(oi -> oi.getTotalItemAmount())
                    .reduce(BigDecimal.ZERO, BigDecimal::add);

            java.time.LocalDateTime lastOrderAt = orders.stream()
                    .map(RestaurantOrder::getCreatedAt)
                    .filter(java.util.Objects::nonNull)
                    .max(java.util.Comparator.naturalOrder())
                    .orElse(null);

            return TableSessionDto.builder()
                    .guestUsers(session.getGuestUsers().stream().map(
                            guest -> GuestUserDto.builder()
                                    .GuestId(guest.getId())
                                    .displayName(guest.getDisplayName())
                                    .build()
                    ).toList())
                    .tableSessionId(session.getId())
                    .cartId(menuCart != null ? menuCart.getId() : null)
                    .tableNumber(session.getRestaurantTable().getTableNumber())
                    .createdAt(session.getCreatedAt())
                    .orderCount(orderCount)
                    .totalBill(totalBill)
                    .lastOrderAt(lastOrderAt)
                    .build();
        }).toList();
    }

    @Override
    public SessionBillDto generateBill(Long sessionId) {
        TableSession session = tableSessionRepository.findById(sessionId)
                .orElseThrow(() -> new ResourceNotFoundException("Session not found"));

        List<RestaurantOrder> orders = restaurantOrderRepository.findByTableSessionId(sessionId);

        Map<Long, BillItemDto> billItemsMap = new HashMap<>();
        BigDecimal grandTotal = BigDecimal.ZERO;

        for (RestaurantOrder order : orders) {
            // Include only orders that are NOT cancelled
            if (order.getStatus() == com.spring.qrmenu.restaurant_ordering_system.entity.type.Status.CANCELLED) {
                continue;
            }

            for (OrderItem item : order.getOrderItems()) {
                Long menuItemId = item.getMenuItem().getId();
                
                if (billItemsMap.containsKey(menuItemId)) {
                    BillItemDto existingItem = billItemsMap.get(menuItemId);
                    existingItem.setQuantity(existingItem.getQuantity() + item.getQuantity());
                    existingItem.setTotalAmount(existingItem.getTotalAmount().add(item.getTotalItemAmount()));
                } else {
                    BillItemDto newItem = BillItemDto.builder()
                            .menuItemId(menuItemId)
                            .itemName(item.getMenuItem().getItemName())
                            .quantity(item.getQuantity())
                            .price(item.getPriceSnapshot())
                            .totalAmount(item.getTotalItemAmount())
                            .build();
                    billItemsMap.put(menuItemId, newItem);
                }
                grandTotal = grandTotal.add(item.getTotalItemAmount());
            }
        }

        return SessionBillDto.builder()
                .tableSessionId(session.getId())
                .tableNumber(session.getRestaurantTable().getTableNumber())
                .items(new ArrayList<>(billItemsMap.values()))
                .grandTotal(grandTotal)
                .build();
    }

    @Override
    public void closeSession(Long sessionId) {
        TableSession session = tableSessionRepository.findById(sessionId)
                .orElseThrow(() -> new ResourceNotFoundException("Session not found"));

        session.setStatus(TableSessionStatusType.CLOSED);
        tableSessionRepository.save(session);

        List<RestaurantOrder> orders = restaurantOrderRepository.findByTableSessionId(sessionId);
        for (RestaurantOrder order : orders) {
            if (order.getStatus() != com.spring.qrmenu.restaurant_ordering_system.entity.type.Status.COMPLETED && 
                order.getStatus() != com.spring.qrmenu.restaurant_ordering_system.entity.type.Status.CANCELLED) {
                order.setStatus(com.spring.qrmenu.restaurant_ordering_system.entity.type.Status.COMPLETED);
            }
        }
        restaurantOrderRepository.saveAll(orders);

        // Notify frontend guests that session is closed
        messagingTemplate.convertAndSend("/topic/session/" + sessionId + "/close", "CLOSED");
    }
}
