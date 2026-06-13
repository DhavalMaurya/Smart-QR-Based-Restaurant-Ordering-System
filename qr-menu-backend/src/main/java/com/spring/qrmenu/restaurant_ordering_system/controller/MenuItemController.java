package com.spring.qrmenu.restaurant_ordering_system.controller;

import com.spring.qrmenu.restaurant_ordering_system.dto.ApiResponse;
import com.spring.qrmenu.restaurant_ordering_system.dto.menuItemDto.AddMenuItemRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.menuItemDto.EditMenuItemRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.menuItemDto.MenuItemDto;
import com.spring.qrmenu.restaurant_ordering_system.service.MenuItemService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/restaurants/menu-item")
@RequiredArgsConstructor
public class MenuItemController {

    private final MenuItemService menuItemService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<MenuItemDto>> addItem(
            @Valid @RequestPart("item") AddMenuItemRequestDto addMenuItemRequestDto,
            @RequestPart("image") MultipartFile image) {
        MenuItemDto responseDto = menuItemService.addMenuItem(addMenuItemRequestDto, image);

        ApiResponse<MenuItemDto> response = ApiResponse
                .<MenuItemDto>builder()
                .success(true)
                .message("Menu Item Created Successfully")
                .status(HttpStatus.CREATED.value())
                .data(responseDto)
                .build();

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<MenuItemDto>>> getAllMenuItemByRestaurant() {

        List<MenuItemDto> menuItemDtos = menuItemService.getAllMenuItemOfRestaurant();

        ApiResponse<List<MenuItemDto>> response = ApiResponse
                .<List<MenuItemDto>>builder()
                .success(true)
                .message("Successfully fetch all menu items")
                .status(HttpStatus.OK.value())
                .timestamp(LocalDateTime.now())
                .data(menuItemDtos)
                .build();

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/category/{categoryId}")
    public ResponseEntity<ApiResponse<List<MenuItemDto>>> getAllMenuItemByCategory(@PathVariable  Long categoryId) {

        List<MenuItemDto> menuItemDtos = menuItemService.getAllMenuItemByCategory(categoryId);

        ApiResponse<List<MenuItemDto>> response = ApiResponse
                .<List<MenuItemDto>>builder()
                .success(true)
                .message("Successfully fetch all menu items")
                .status(HttpStatus.OK.value())
                .timestamp(LocalDateTime.now())
                .data(menuItemDtos)
                .build();

        return new ResponseEntity<>(response, HttpStatus.OK);
    }


    @PutMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<MenuItemDto>> editMenuItem(@RequestPart("item") EditMenuItemRequestDto editMenuItemRequestDto, @RequestPart(value = "image" , required = false) MultipartFile image) {
        MenuItemDto responseDto = menuItemService.editMenuItem(editMenuItemRequestDto, image);
        ApiResponse<MenuItemDto> response = ApiResponse
                .<MenuItemDto>builder()
                .success(true)
                .message("Menu item edit Successfully")
                .status(HttpStatus.OK.value())
                .data(responseDto)
                .build();
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @DeleteMapping("/{menuItemId}")
    public ResponseEntity<ApiResponse<Void>> deleteMenuItem (@PathVariable Long menuItemId){
        menuItemService.deleteMenuItem(menuItemId);
        ApiResponse<Void> response = ApiResponse
                .<Void>builder()
                .success(true)
                .message("Menu item delete Successfully")
                .status(HttpStatus.OK.value())
                .data(null)
                .build();
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @PatchMapping("/toggle-availability/{menuItemId}")
    public ResponseEntity<ApiResponse<Void>> menuItemAvailability (@PathVariable Long menuItemId){
        menuItemService.toggleMenuItemAvailability(menuItemId);
        ApiResponse<Void> response = ApiResponse
                .<Void>builder()
                .success(true)
                .message("Menu item availability update Successfully")
                .status(HttpStatus.OK.value())
                .data(null)
                .build();
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/public/{restaurantId}")
    public ResponseEntity<ApiResponse<List<MenuItemDto>>> getPublicMenu(@PathVariable Long restaurantId) {
        List<MenuItemDto> menuItems = menuItemService.getPublicMenuByRestaurantId(restaurantId);

        ApiResponse<List<MenuItemDto>> response = ApiResponse
                .<List<MenuItemDto>>builder()
                .success(true)
                .message("Menu fetched successfully")
                .status(HttpStatus.OK.value())
                .data(menuItems)
                .build();

        return new ResponseEntity<>(response, HttpStatus.OK);
    }
}
