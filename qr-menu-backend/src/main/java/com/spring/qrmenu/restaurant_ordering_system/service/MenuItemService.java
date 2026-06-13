package com.spring.qrmenu.restaurant_ordering_system.service;

import com.spring.qrmenu.restaurant_ordering_system.dto.menuItemDto.AddMenuItemRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.menuItemDto.EditMenuItemRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.menuItemDto.MenuItemDto;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface MenuItemService {
    MenuItemDto addMenuItem (AddMenuItemRequestDto addMenuItemRequestDto , MultipartFile image);
    List<MenuItemDto> getAllMenuItemOfRestaurant();
    List<MenuItemDto> getAllMenuItemByCategory(Long CategoryId);
    public MenuItemDto editMenuItem (EditMenuItemRequestDto editMenuItemRequestDto , MultipartFile image);
    public Void deleteMenuItem (Long menuItemId);
    public Void toggleMenuItemAvailability(Long menuItemId);

    List<MenuItemDto> getPublicMenuByRestaurantId(Long restaurantId);
}
