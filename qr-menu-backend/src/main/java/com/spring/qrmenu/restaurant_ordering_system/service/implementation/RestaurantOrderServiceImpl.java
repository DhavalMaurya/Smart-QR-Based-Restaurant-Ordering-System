package com.spring.qrmenu.restaurant_ordering_system.service.implementation;

import com.spring.qrmenu.restaurant_ordering_system.dto.cartDto.CartResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.orderDto.OrderItemNoteDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.orderDto.OrderItemResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.orderDto.OrderResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.orderDto.PlaceOrderRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.entity.*;
import com.spring.qrmenu.restaurant_ordering_system.entity.type.Status;
import com.spring.qrmenu.restaurant_ordering_system.error.BadRequestException;
import com.spring.qrmenu.restaurant_ordering_system.error.ResourceNotFoundException;
import com.spring.qrmenu.restaurant_ordering_system.dto.dashboard.DashboardStatsDto;
import com.spring.qrmenu.restaurant_ordering_system.entity.type.OrderType;
import com.spring.qrmenu.restaurant_ordering_system.entity.type.TableSessionStatusType;
import com.spring.qrmenu.restaurant_ordering_system.repository.*;
import com.spring.qrmenu.restaurant_ordering_system.service.RestaurantOrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Service
@RequiredArgsConstructor
@Transactional
public class RestaurantOrderServiceImpl implements RestaurantOrderService {

    private final MenuCartRepository menuCartRepository;
    private final RestaurantOrderRepository restaurantOrderRepository;
    private final OrderItemRepository orderItemRepository;
    private final TableSessionRepository tableSessionRepository;
    private final RestaurantRepository restaurantRepository;
    private final MenuItemRepository menuItemRepository;
    private final SimpMessagingTemplate messagingTemplate;

    @Override
    public OrderResponseDto placeOrder(PlaceOrderRequestDto requestDto) {
        MenuCart menuCart = menuCartRepository.findById(requestDto.getCartId())
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found"));

        if (menuCart.getCartItems() == null || menuCart.getCartItems().isEmpty()) {
            throw new BadRequestException("Cannot place order with empty cart");
        }

        TableSession tableSession = menuCart.getTableSession();
        Restaurant restaurant = tableSession.getRestaurant();
        RestaurantTable table = tableSession.getRestaurantTable();

        // 1. Create the base order
        RestaurantOrder order = new RestaurantOrder();
        order.setRestaurant(restaurant);
        order.setTable(table);
        order.setTableSession(tableSession);
        order.setOrderType(OrderType.DINE_IN);
        order.setStatus(Status.PLACED);
        order.setGuestId(requestDto.getGuestId());
        order = restaurantOrderRepository.save(order);

        // Map descriptions by menuItemId
        Map<Long, String> itemDescriptions = requestDto.getItems() != null ? 
            requestDto.getItems().stream()
                .collect(Collectors.toMap(OrderItemNoteDto::getCartItemId, OrderItemNoteDto::getDescription))
            : Map.of();

        BigDecimal totalAmount = BigDecimal.ZERO;
        List<OrderItem> orderItems = new ArrayList<>();
        List<String> summaryParts = new ArrayList<>();

        // 2. Convert Cart Items to Order Items
        for (CartItem cartItem : menuCart.getCartItems()) {
            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setMenuItem(cartItem.getMenuItem());
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setPriceSnapshot(cartItem.getPriceSnapshot());
            orderItem.setTotalItemAmount(cartItem.getTotalItemAmount());
            
            // Get description (if user typed any special request)
            String description = itemDescriptions.getOrDefault(cartItem.getMenuItem().getId(), "");
            orderItem.setDescription(description);

            orderItems.add(orderItem);
            totalAmount = totalAmount.add(cartItem.getTotalItemAmount());

            summaryParts.add(cartItem.getMenuItem().getItemName() + " (" + cartItem.getQuantity() + ")");
        }

        orderItemRepository.saveAll(orderItems);
        order.setOrderItems(orderItems);

        // 3. Clear the cart
        menuCart.getCartItems().clear();
        menuCartRepository.save(menuCart);

        // 4. Build Response DTO
        String itemsSummary = String.join(", ", summaryParts);
        
        List<OrderItemResponseDto> orderItemDtos = orderItems.stream().map(oi -> 
            OrderItemResponseDto.builder()
                .id(oi.getId())
                .itemName(oi.getMenuItem().getItemName())
                .quantity(oi.getQuantity())
                .price(oi.getPriceSnapshot())
                .totalAmount(oi.getTotalItemAmount())
                .description(oi.getDescription())
                .build()
        ).toList();

        OrderResponseDto responseDto = OrderResponseDto.builder()
                .orderId(order.getId())
                .tableNumber(table.getTableNumber())
                .itemsSummary(itemsSummary)
                .totalAmount(totalAmount)
                .status(order.getStatus())
                .createdAt(order.getCreatedAt())
                .items(orderItemDtos)
                .orderType(order.getOrderType())
                .customerName(order.getCustomerName())
                .build();

        // 5. Broadcast to Owner Dashboard
        messagingTemplate.convertAndSend("/topic/restaurant/" + restaurant.getId() + "/orders", responseDto);

        // 6. Broadcast empty cart to all guests at the table
        CartResponseDto emptyCartResponse = CartResponseDto.builder()
                .cartId(menuCart.getId())
                .items(new ArrayList<>())
                .build();
        messagingTemplate.convertAndSend("/topic/cart/" + menuCart.getId(), emptyCartResponse);

        return responseDto;
    }

    @Override
    public List<OrderResponseDto> getActiveOrders(Long restaurantId) {
        // Fetch orders for this restaurant that are NOT completed or cancelled
        List<RestaurantOrder> orders = restaurantOrderRepository.findByRestaurantIdAndStatusNotIn(
                restaurantId, 
                List.of(Status.COMPLETED, Status.CANCELLED)
        );

        return orders.stream().map(order -> {
            List<String> summaryParts = order.getOrderItems().stream()
                    .map(oi -> oi.getMenuItem().getItemName() + " (" + oi.getQuantity() + ")")
                    .toList();

            BigDecimal total = order.getOrderItems().stream()
                    .map(OrderItem::getTotalItemAmount)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);

            return OrderResponseDto.builder()
                    .orderId(order.getId())
                    .tableNumber(order.getTable() != null ? order.getTable().getTableNumber() : "Takeaway")
                    .itemsSummary(String.join(", ", summaryParts))
                    .totalAmount(total)
                    .status(order.getStatus())
                    .createdAt(order.getCreatedAt())
                    .orderType(order.getOrderType())
                    .customerName(order.getCustomerName())
                    .build();
        }).toList();
    }

    @Override
    public OrderResponseDto updateOrderStatus(Long orderId, Status newStatus) {
        RestaurantOrder order = restaurantOrderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        order.setStatus(newStatus);
        restaurantOrderRepository.save(order);

        List<String> summaryParts = order.getOrderItems().stream()
                .map(oi -> oi.getMenuItem().getItemName() + " (" + oi.getQuantity() + ")")
                .toList();

        BigDecimal total = order.getOrderItems().stream()
                .map(OrderItem::getTotalItemAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        OrderResponseDto responseDto = OrderResponseDto.builder()
                .orderId(order.getId())
                .tableNumber(order.getTable() != null ? order.getTable().getTableNumber() : "Takeaway")
                .itemsSummary(String.join(", ", summaryParts))
                .totalAmount(total)
                .status(order.getStatus())
                .createdAt(order.getCreatedAt())
                .orderType(order.getOrderType())
                .customerName(order.getCustomerName())
                .build();

        // Broadcast to Dashboard so it updates live
        messagingTemplate.convertAndSend("/topic/restaurant/" + order.getRestaurant().getId() + "/orders", responseDto);

        return responseDto;
    }

    @Override
    public DashboardStatsDto getDashboardStats(Long restaurantId) {
        LocalDateTime startOfDay = LocalDateTime.now().with(LocalTime.MIN);
        LocalDateTime endOfDay = LocalDateTime.now().with(LocalTime.MAX);

        // Fetch all orders for today
        List<RestaurantOrder> todaysOrdersList = restaurantOrderRepository.findAll().stream()
                .filter(o -> o.getRestaurant().getId().equals(restaurantId))
                .filter(o -> o.getCreatedAt().isAfter(startOfDay) && o.getCreatedAt().isBefore(endOfDay))
                .toList();

        long todaysOrdersCount = todaysOrdersList.size();

        // Calculate Revenue from completed orders today
        BigDecimal revenue = todaysOrdersList.stream()
                .filter(o -> o.getStatus() == Status.COMPLETED)
                .flatMap(o -> o.getOrderItems().stream())
                .map(OrderItem::getTotalItemAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Calculate Pending orders overall (not just today)
        long pendingOrdersCount = restaurantOrderRepository.findByRestaurantIdAndStatusNotIn(
                restaurantId, 
                List.of(Status.COMPLETED, Status.CANCELLED, Status.READY)
        ).size();

        // Active Tables
        long activeTablesCount = tableSessionRepository.findByRestaurantIdAndStatus(restaurantId, TableSessionStatusType.ACTIVE).size();

        return DashboardStatsDto.builder()
                .todaysRevenue(revenue)
                .todaysOrders(todaysOrdersCount)
                .pendingOrders(pendingOrdersCount)
                .activeTables(activeTablesCount)
                .build();
    }

    @Override
    public OrderResponseDto placeTakeawayOrder(com.spring.qrmenu.restaurant_ordering_system.dto.orderDto.PlaceTakeawayOrderRequestDto requestDto) {
        Restaurant restaurant = restaurantRepository.findById(requestDto.getRestaurantId())
                .orElseThrow(() -> new ResourceNotFoundException("Restaurant not found"));

        if (requestDto.getItems() == null || requestDto.getItems().isEmpty()) {
            throw new BadRequestException("Cannot place order with empty items list");
        }

        // 1. Create the base order
        RestaurantOrder order = new RestaurantOrder();
        order.setRestaurant(restaurant);
        order.setTable(null); // No table for takeaway
        order.setTableSession(null); // No session for takeaway
        order.setOrderType(OrderType.TAKEAWAY);
        order.setCustomerName(requestDto.getCustomerName());
        order.setStatus(Status.PLACED);
        order.setGuestId(requestDto.getGuestId());
        order = restaurantOrderRepository.save(order);

        BigDecimal totalAmount = BigDecimal.ZERO;
        List<OrderItem> orderItems = new ArrayList<>();
        List<String> summaryParts = new ArrayList<>();

        // 2. Convert Items to Order Items
        for (com.spring.qrmenu.restaurant_ordering_system.dto.orderDto.TakeawayItemDto itemDto : requestDto.getItems()) {
            MenuItem menuItem = menuItemRepository.findById(itemDto.getMenuItemId())
                    .orElseThrow(() -> new ResourceNotFoundException("Menu item not found"));

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setMenuItem(menuItem);
            orderItem.setQuantity(itemDto.getQuantity());
            orderItem.setPriceSnapshot(menuItem.getPrice());

            BigDecimal itemTotal = menuItem.getPrice().multiply(new BigDecimal(itemDto.getQuantity()));
            orderItem.setTotalItemAmount(itemTotal);
            orderItem.setDescription(itemDto.getDescription() != null ? itemDto.getDescription() : "");

            orderItems.add(orderItem);
            totalAmount = totalAmount.add(itemTotal);

            summaryParts.add(menuItem.getItemName() + " (" + itemDto.getQuantity() + ")");
        }

        orderItemRepository.saveAll(orderItems);
        order.setOrderItems(orderItems);

        // 3. Build Response DTO
        String itemsSummary = String.join(", ", summaryParts);
        
        List<OrderItemResponseDto> orderItemDtos = orderItems.stream().map(oi -> 
            OrderItemResponseDto.builder()
                .id(oi.getId())
                .itemName(oi.getMenuItem().getItemName())
                .quantity(oi.getQuantity())
                .price(oi.getPriceSnapshot())
                .totalAmount(oi.getTotalItemAmount())
                .description(oi.getDescription())
                .build()
        ).toList();

        OrderResponseDto responseDto = OrderResponseDto.builder()
                .orderId(order.getId())
                .tableNumber("Takeaway")
                .itemsSummary(itemsSummary)
                .totalAmount(totalAmount)
                .status(order.getStatus())
                .createdAt(order.getCreatedAt())
                .orderType(order.getOrderType())
                .customerName(order.getCustomerName())
                .items(orderItemDtos)
                .build();

        // 4. Broadcast to Owner Dashboard
        messagingTemplate.convertAndSend("/topic/restaurant/" + restaurant.getId() + "/orders", responseDto);

        return responseDto;
    }

    @Override
    public List<OrderResponseDto> getOrdersBySession(Long tableSessionId) {
        List<RestaurantOrder> orders = restaurantOrderRepository.findByTableSessionId(tableSessionId);

        return orders.stream().map(order -> {
            List<String> summaryParts = order.getOrderItems().stream()
                    .map(oi -> oi.getMenuItem().getItemName() + " (" + oi.getQuantity() + ")")
                    .toList();

            BigDecimal total = order.getOrderItems().stream()
                    .map(OrderItem::getTotalItemAmount)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);

            List<OrderItemResponseDto> itemDtos = order.getOrderItems().stream().map(oi ->
                OrderItemResponseDto.builder()
                    .id(oi.getId())
                    .itemName(oi.getMenuItem().getItemName())
                    .quantity(oi.getQuantity())
                    .price(oi.getPriceSnapshot())
                    .totalAmount(oi.getTotalItemAmount())
                    .description(oi.getDescription())
                    .build()
            ).toList();

            return OrderResponseDto.builder()
                    .orderId(order.getId())
                    .tableNumber(order.getTable() != null ? order.getTable().getTableNumber() : "Takeaway")
                    .itemsSummary(String.join(", ", summaryParts))
                    .totalAmount(total)
                    .status(order.getStatus())
                    .createdAt(order.getCreatedAt())
                    .orderType(order.getOrderType())
                    .customerName(order.getCustomerName())
                    .items(itemDtos)
                    .build();
        }).toList();
    }

    @Override
    public List<OrderResponseDto> getPastOrders(Long restaurantId, String guestId) {
        if (guestId == null || guestId.isBlank()) {
            return new ArrayList<>();
        }
        
        List<RestaurantOrder> orders = restaurantOrderRepository.findByRestaurantIdAndGuestIdOrderByCreatedAtDesc(restaurantId, guestId);

        return orders.stream().map(order -> {
            List<String> summaryParts = order.getOrderItems().stream()
                    .map(oi -> oi.getMenuItem().getItemName() + " (" + oi.getQuantity() + ")")
                    .toList();

            BigDecimal total = order.getOrderItems().stream()
                    .map(OrderItem::getTotalItemAmount)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);

            List<OrderItemResponseDto> itemDtos = order.getOrderItems().stream().map(oi ->
                OrderItemResponseDto.builder()
                    .id(oi.getId())
                    .itemName(oi.getMenuItem().getItemName())
                    .quantity(oi.getQuantity())
                    .price(oi.getPriceSnapshot())
                    .totalAmount(oi.getTotalItemAmount())
                    .description(oi.getDescription())
                    .build()
            ).toList();

            return OrderResponseDto.builder()
                    .orderId(order.getId())
                    .tableNumber(order.getTable() != null ? order.getTable().getTableNumber() : "Takeaway")
                    .itemsSummary(String.join(", ", summaryParts))
                    .totalAmount(total)
                    .status(order.getStatus())
                    .createdAt(order.getCreatedAt())
                    .orderType(order.getOrderType())
                    .customerName(order.getCustomerName())
                    .items(itemDtos)
                    .build();
        }).toList();
    }

    @Override
    public List<OrderResponseDto> getOrderHistory(Long restaurantId, String from, String to) {
        List<RestaurantOrder> orders;

        if (from != null && to != null && !from.isBlank() && !to.isBlank()) {
            java.time.LocalDateTime fromDate = java.time.LocalDate.parse(from).atStartOfDay();
            java.time.LocalDateTime toDate = java.time.LocalDate.parse(to).atTime(java.time.LocalTime.MAX);
            orders = restaurantOrderRepository.findByRestaurantIdAndCreatedAtBetweenOrderByCreatedAtDesc(restaurantId, fromDate, toDate);
        } else {
            orders = restaurantOrderRepository.findByRestaurantIdOrderByCreatedAtDesc(restaurantId);
        }

        return orders.stream().map(order -> {
            List<String> summaryParts = order.getOrderItems().stream()
                    .map(oi -> oi.getMenuItem().getItemName() + " (" + oi.getQuantity() + ")")
                    .toList();

            BigDecimal total = order.getOrderItems().stream()
                    .map(OrderItem::getTotalItemAmount)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);

            List<OrderItemResponseDto> itemDtos = order.getOrderItems().stream().map(oi ->
                OrderItemResponseDto.builder()
                    .id(oi.getId())
                    .itemName(oi.getMenuItem().getItemName())
                    .quantity(oi.getQuantity())
                    .price(oi.getPriceSnapshot())
                    .totalAmount(oi.getTotalItemAmount())
                    .description(oi.getDescription())
                    .build()
            ).toList();

            return OrderResponseDto.builder()
                    .orderId(order.getId())
                    .tableNumber(order.getTable() != null ? order.getTable().getTableNumber() : "Takeaway")
                    .itemsSummary(String.join(", ", summaryParts))
                    .totalAmount(total)
                    .status(order.getStatus())
                    .createdAt(order.getCreatedAt())
                    .orderType(order.getOrderType())
                    .customerName(order.getCustomerName())
                    .items(itemDtos)
                    .build();
        }).toList();
    }
}
