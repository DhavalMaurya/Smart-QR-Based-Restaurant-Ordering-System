package com.spring.qrmenu.restaurant_ordering_system.service.implementation;

import com.cloudinary.Cloudinary;
import com.spring.qrmenu.restaurant_ordering_system.config.CustomUserDetails;
import com.spring.qrmenu.restaurant_ordering_system.dto.categoryDto.CategoryResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.menuItemDto.AddMenuItemRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.menuItemDto.EditMenuItemRequestDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.menuItemDto.MenuItemDto;
import com.spring.qrmenu.restaurant_ordering_system.entity.Category;
import com.spring.qrmenu.restaurant_ordering_system.entity.MenuItem;
import com.spring.qrmenu.restaurant_ordering_system.entity.Restaurant;
import com.spring.qrmenu.restaurant_ordering_system.error.BadRequestException;
import com.spring.qrmenu.restaurant_ordering_system.error.DuplicateResourceException;
import com.spring.qrmenu.restaurant_ordering_system.error.ResourceNotFoundException;
import com.spring.qrmenu.restaurant_ordering_system.repository.CategoryRepository;
import com.spring.qrmenu.restaurant_ordering_system.repository.MenuItemRepository;
import com.spring.qrmenu.restaurant_ordering_system.repository.RestaurantRepository;
import com.spring.qrmenu.restaurant_ordering_system.service.MenuItemService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class MenuItemServiceImpl implements MenuItemService {

    private final Cloudinary cloudinary;
    private final CategoryRepository categoryRepository;
    private final MenuItemRepository menuItemRepository;
    private final RestaurantRepository restaurantRepository;

    @Override
    @Transactional
    public MenuItemDto addMenuItem(AddMenuItemRequestDto addMenuItemRequestDto, MultipartFile image) {

        String image_url = null;

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        CustomUserDetails userDetails = (CustomUserDetails) Objects.requireNonNull(authentication).getPrincipal();

        Long restaurantId = userDetails.getRestaurantId();

        // Validate  image existence
        if (!image.isEmpty()) {
            try {
                Map<String, Object> options = Map.of(
                        "folder", "qr-menu/menu-items"
                );
                Map data = this.cloudinary.uploader().upload(image.getBytes(),options);
                image_url = (String) data.get("secure_url");

            } catch (IOException e) {
                throw new BadRequestException("Fail to upload image " + e.getMessage());
            }

        }

        Restaurant restaurant = restaurantRepository.findById(restaurantId)
                .orElseThrow(() -> new ResourceNotFoundException("Restaurant Not found"));

        if(menuItemRepository.existsByRestaurantIdAndItemNameIgnoreCase(restaurantId , addMenuItemRequestDto.getItemName().trim())){
            throw new DuplicateResourceException("Menu item already exist");
        }

        // Validate Category existence
        Category category = categoryRepository.findById(addMenuItemRequestDto.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Invalid Category ID , Category not found "));

        // Build and save Entity
        MenuItem menuItem = MenuItem.builder()
                .itemName(addMenuItemRequestDto.getItemName().trim())
                .price(addMenuItemRequestDto.getPrice())
                .category(category)
                .imageUrl(image_url)
                .description(addMenuItemRequestDto.getDescription())
                .mealType(addMenuItemRequestDto.getMealType())
                .isAvailable(true)
                .restaurant(restaurant)
                .build();
        MenuItem saveItem = menuItemRepository.save(menuItem);
        category.getMenuItems().add(saveItem);

        return MenuItemDto
                .builder()
                .itemName(saveItem.getItemName().trim())
                .price(saveItem.getPrice())
                .description(saveItem.getDescription())
                .mealType(saveItem.getMealType())
                .imageUrl(saveItem.getImageUrl())
                .isAvailable(saveItem.getIsAvailable())
                .createdAt(saveItem.getCreatedAt())
                .id(saveItem.getId())
                .category(
                        CategoryResponseDto
                                .builder()
                                .id(category.getId())
                                .categoryName(category.getCategoryName())
                                .description(category.getDescription())
                                .build())
                .build();
    }

    @Override
    public List<MenuItemDto> getAllMenuItemOfRestaurant() {
        CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Long restaurantId = userDetails.getRestaurantId();

        if(restaurantId == null || restaurantRepository.findById(restaurantId).isEmpty()){
            throw new BadRequestException("Restaurant not found");
        }

        List <MenuItem> items = menuItemRepository.findByRestaurantId(restaurantId);

        List <MenuItemDto> menuItemDtos = items.stream().map((item)->
                MenuItemDto
                        .builder()
                        .id(item.getId())
                        .itemName(item.getItemName())
                        .price(item.getPrice())
                        .description(item.getDescription())
                        .mealType(item.getMealType())
                        .imageUrl(item.getImageUrl())
                        .isAvailable(item.getIsAvailable())
                        .createdAt(item.getCreatedAt())
                        .category(CategoryResponseDto
                                .builder()
                                .id(item.getCategory().getId())
                                .categoryName(item.getCategory().getCategoryName())
                                .description(item.getCategory().getDescription())
                                .build())
                        .build()
                ).toList();

        return menuItemDtos;
    }

    @Override
    public List<MenuItemDto> getAllMenuItemByCategory(Long categoryId) {

        if(categoryId == null || categoryRepository.findById(categoryId).isEmpty()){
            throw new BadRequestException("Category Not Found");
        }

        List <MenuItem> items = menuItemRepository.findByCategoryId(categoryId);

        List <MenuItemDto> menuItemDtos = items.stream().map((item)->
                MenuItemDto
                        .builder()
                        .id(item.getId())
                        .itemName(item.getItemName())
                        .price(item.getPrice())
                        .category(CategoryResponseDto
                                .builder()
                                .id(item.getCategory().getId())
                                .categoryName(item.getCategory().getCategoryName())
                                .description(item.getCategory().getDescription())
                                .build())
                        .build()
        ).toList();

        return menuItemDtos;
    }

    @Override
    @Transactional
    public MenuItemDto editMenuItem (EditMenuItemRequestDto editMenuItemRequestDto , MultipartFile image) {

        MenuItem menuItem = menuItemRepository.findById(editMenuItemRequestDto.getId()).orElseThrow(()-> new ResourceNotFoundException("Menu Item not found with this Id" + editMenuItemRequestDto.getId()));
        if(!menuItem.getCategory().getId().equals(editMenuItemRequestDto.getCategoryId())) {

//            //remove menu item from old category
//            Category oldCategory = categoryRepository.findById(menuItem.getCategory().getId()).orElseThrow(()-> new ResourceNotFoundException("Category Not Found"));

//            oldCategory.getMenuItems().remove(menuItem);
//            categoryRepository.save(oldCategory);

            Category category = categoryRepository.findById(editMenuItemRequestDto.getCategoryId()).orElseThrow(()->new ResourceNotFoundException("Category Not found"));
            menuItem.setCategory(category);
            category.getMenuItems().add(menuItem);
            categoryRepository.save(category);

        }

        if(image != null && !image.isEmpty()){
            try {
                Map<String, Object> options = Map.of(
                        "folder", "qr-menu/menu-items"
                );
                Map data = this.cloudinary.uploader().upload(image.getBytes(), options);
                String image_url = (String) data.get("secure_url");
                menuItem.setImageUrl(image_url);
            } catch (IOException e) {
                throw new BadRequestException("Fail to upload image " + e.getMessage());
            }
        }

        menuItem.setItemName(editMenuItemRequestDto.getItemName());
        menuItem.setDescription(editMenuItemRequestDto.getDescription());
        menuItem.setPrice(editMenuItemRequestDto.getPrice());
        menuItem.setMealType(editMenuItemRequestDto.getMealType());
        menuItem.setUpdatedAt(LocalDateTime.now());


        return MenuItemDto.builder()
                .id(menuItem.getId())
                .itemName(menuItem.getItemName())
                .price(menuItem.getPrice())
                .mealType(menuItem.getMealType())
                .category(
                        CategoryResponseDto
                                .builder()
                                .id(menuItem.getCategory().getId())
                                .categoryName(menuItem.getCategory().getCategoryName())
                                .description(menuItem.getCategory().getDescription())
                                .build()
                )
                .description(menuItem.getDescription())
                .imageUrl(menuItem.getImageUrl())
                .isAvailable(menuItem.getIsAvailable())
                .createdAt(menuItem.getCreatedAt())
                .build();
    }

    @Override
    public Void deleteMenuItem (Long menuItemId){
        MenuItem menuItem = menuItemRepository.findById(menuItemId).orElseThrow(()->new ResourceNotFoundException("Menu item ot found"));
        menuItemRepository.deleteById(menuItemId);
        return null;
    }

    @Override
    public Void toggleMenuItemAvailability(Long menuItemId){

        MenuItem menuItem = menuItemRepository.findById(menuItemId).orElseThrow(()->new ResourceNotFoundException("Menu Item not found"));
        menuItem.setIsAvailable(!menuItem.getIsAvailable());
        menuItemRepository.save(menuItem);
        return null;
    }

    @Override
    public List<MenuItemDto> getPublicMenuByRestaurantId(Long restaurantId) {
        if (restaurantId == null || restaurantRepository.findById(restaurantId).isEmpty()) {
            throw new ResourceNotFoundException("Restaurant not found");
        }

        List<MenuItem> items = menuItemRepository.findByRestaurantId(restaurantId);

        return items.stream()
                .filter(item -> Boolean.TRUE.equals(item.getIsAvailable()))
                .map(item -> MenuItemDto.builder()
                        .id(item.getId())
                        .itemName(item.getItemName())
                        .price(item.getPrice())
                        .description(item.getDescription())
                        .mealType(item.getMealType())
                        .imageUrl(item.getImageUrl())
                        .isAvailable(item.getIsAvailable())
                        .createdAt(item.getCreatedAt())
                        .category(CategoryResponseDto.builder()
                                .id(item.getCategory().getId())
                                .categoryName(item.getCategory().getCategoryName())
                                .description(item.getCategory().getDescription())
                                .build())
                        .build())
                .toList();
    }
}
