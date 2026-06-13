package com.spring.qrmenu.restaurant_ordering_system.controller;

import com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto.CreateSessionRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.TableSessionDto.TableSessionDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.cartDto.AddCartItemRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.cartDto.CartActionDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.cartDto.CartItemResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.cartDto.CartResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.service.MenuCartService;
import com.spring.qrmenu.restaurant_ordering_system.service.TableSessionService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
@RequiredArgsConstructor
public class MenuCartWebSocketController {

    private final MenuCartService menuCartService;
    private final TableSessionService tableSessionService;
    private final SimpMessagingTemplate messagingTemplate;

    @MessageMapping("/cart.add")
    public void addItemToCart (AddCartItemRequestDto addCartItemRequestDto) {
        menuCartService.addCartItem(addCartItemRequestDto);

        CartResponseDto responseDto = menuCartService.getCart(addCartItemRequestDto.getMenuCartId());

        messagingTemplate.convertAndSend("/topic/cart/"+addCartItemRequestDto.getMenuCartId() , responseDto);
    }

    @MessageMapping("/cart.remove")
    public void removeItemFromCart (CartActionDto cartActionDto){

        menuCartService.removeItem(cartActionDto.getCartItemId());
        CartResponseDto responseDto = menuCartService.getCart(cartActionDto.getCartId());
        messagingTemplate.convertAndSend("/topic/cart/" + cartActionDto.getCartId() , responseDto);

    }

    @MessageMapping("/cart.decrease")
    public void decreaseItemFromCart (CartActionDto cartActionDto){

        menuCartService.decreaseQuantity(cartActionDto.getCartItemId());
        CartResponseDto responseDto = menuCartService.getCart(cartActionDto.getCartId());
        messagingTemplate.convertAndSend("/topic/cart/" + cartActionDto.getCartId() , responseDto);

    }

    // Broadcast a waiter call to the restaurant dashboard
    @MessageMapping("/waiter.call")
    public void callWaiter(WaiterCallDto waiterCallDto) {
        messagingTemplate.convertAndSend(
            "/topic/restaurant/" + waiterCallDto.getRestaurantId() + "/waiter-call",
            waiterCallDto
        );
    }

    @Data
    public static class WaiterCallDto {
        private Long restaurantId;
        private String tableNumber;
        private String guestName;
    }
}
