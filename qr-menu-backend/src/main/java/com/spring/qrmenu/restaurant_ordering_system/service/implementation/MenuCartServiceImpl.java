package com.spring.qrmenu.restaurant_ordering_system.service.implementation;

import com.spring.qrmenu.restaurant_ordering_system.dto.cartDto.AddCartItemRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.cartDto.CartItemResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.cartDto.CartResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.entity.CartItem;
import com.spring.qrmenu.restaurant_ordering_system.entity.GuestUser;
import com.spring.qrmenu.restaurant_ordering_system.entity.MenuCart;
import com.spring.qrmenu.restaurant_ordering_system.entity.MenuItem;
import com.spring.qrmenu.restaurant_ordering_system.error.ResourceNotFoundException;
import com.spring.qrmenu.restaurant_ordering_system.repository.CartItemRepository;
import com.spring.qrmenu.restaurant_ordering_system.repository.GuestUserRepository;
import com.spring.qrmenu.restaurant_ordering_system.repository.MenuCartRepository;
import com.spring.qrmenu.restaurant_ordering_system.repository.MenuItemRepository;
import com.spring.qrmenu.restaurant_ordering_system.service.MenuCartService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class MenuCartServiceImpl implements MenuCartService {

    private final MenuItemRepository menuItemRepository;
    private final MenuCartRepository menuCartRepository;
    private final GuestUserRepository guestUserRepository;
    private final CartItemRepository cartItemRepository;

    @Override
    public void addCartItem(AddCartItemRequestDto addCartItemRequestDto) {

        MenuCart menuCart = menuCartRepository.findById(addCartItemRequestDto.getMenuCartId()).orElseThrow(() -> new ResourceNotFoundException("Cart doesn't found , Invalid Cart Id"));

        MenuItem menuItem = menuItemRepository.findById(addCartItemRequestDto.getMenuItemId()).orElseThrow(() -> new ResourceNotFoundException("Menu Item doesn't found"));

        GuestUser guestUser = guestUserRepository.findByGuestId(addCartItemRequestDto.getGuestUserUid()).orElseThrow(() -> new ResourceNotFoundException("Guest user not found "));

        CartItem existenceCartItem = cartItemRepository.findByMenuCartAndMenuItem(menuCart, menuItem).orElse(null);

        if (existenceCartItem != null) {
            int qty = existenceCartItem.getQuantity() + addCartItemRequestDto.getQuantity();
            existenceCartItem.setQuantity(qty);

            existenceCartItem.setTotalItemAmount(existenceCartItem.getPriceSnapshot().multiply(BigDecimal.valueOf(existenceCartItem.getQuantity())));

            cartItemRepository.save(existenceCartItem);

        } else {
            CartItem cartItem = CartItem
                    .builder()
                    .menuCart(menuCart)
                    .menuItem(menuItem)
                    .guestUser(guestUser)
                    .quantity(addCartItemRequestDto.getQuantity())
                    .priceSnapshot(menuItem.getPrice())
                    .build();


            cartItem.setTotalItemAmount(cartItem.getPriceSnapshot().multiply(BigDecimal.valueOf(cartItem.getQuantity())));
            cartItemRepository.save(cartItem);
        }

    }

    @Override
    public void removeItem(Long cartItemId) {

        CartItem cartItem = cartItemRepository.findById(cartItemId).orElseThrow(() -> new ResourceNotFoundException("Cart Item doesn't exist"));
        cartItemRepository.delete(cartItem);
    }

    @Override
    public void decreaseQuantity(Long cartItemId) {

        CartItem cartItem = cartItemRepository.findById(cartItemId).orElseThrow(() -> new ResourceNotFoundException("Cart Item doesn't exist"));

        if (cartItem.getQuantity() <= 1) {
            cartItemRepository.delete(cartItem);
            return;
        }

        int qty = cartItem.getQuantity() - 1;
        cartItem.setQuantity(qty);

        cartItem.setTotalItemAmount(cartItem.getPriceSnapshot().multiply(BigDecimal.valueOf(cartItem.getQuantity())));
        cartItemRepository.save(cartItem);
    }

    @Override
    public CartResponseDto getCart(Long menuCartId) {

        MenuCart menuCart = menuCartRepository.findById(menuCartId).orElseThrow(() -> new ResourceNotFoundException("Cart not found"));

        List<CartItemResponseDto> items = menuCart.getCartItems().stream().map(item -> CartItemResponseDto.builder().cartItemId(item.getId()).menuItemId(item.getMenuItem().getId()).guestUser(item.getGuestUser().getDisplayName()).quantity(item.getQuantity()).price(item.getPriceSnapshot()).totalAmount(item.getTotalItemAmount()).build()).toList();

        return CartResponseDto.builder().cartId(menuCart.getId()).items(items).build();
    }
}
