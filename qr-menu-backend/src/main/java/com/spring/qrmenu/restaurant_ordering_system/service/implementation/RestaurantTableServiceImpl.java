package com.spring.qrmenu.restaurant_ordering_system.service.implementation;

import com.google.zxing.WriterException;
import com.spring.qrmenu.restaurant_ordering_system.config.CustomUserDetails;
import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantTableDto.QrCodeResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.dto.restaurantTableDto.RestaurantTableResponseDto;
import com.spring.qrmenu.restaurant_ordering_system.entity.QrCode;
import com.spring.qrmenu.restaurant_ordering_system.entity.Restaurant;
import com.spring.qrmenu.restaurant_ordering_system.entity.RestaurantTable;
import com.spring.qrmenu.restaurant_ordering_system.entity.type.QrType;
import com.spring.qrmenu.restaurant_ordering_system.error.DuplicateResourceException;
import com.spring.qrmenu.restaurant_ordering_system.error.ResourceNotFoundException;
import com.spring.qrmenu.restaurant_ordering_system.repository.QrCodeRepository;
import com.spring.qrmenu.restaurant_ordering_system.repository.RestaurantRepository;
import com.spring.qrmenu.restaurant_ordering_system.repository.RestaurantTableRepository;
import com.spring.qrmenu.restaurant_ordering_system.service.QrCodeService;
import com.spring.qrmenu.restaurant_ordering_system.service.RestaurantTableService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;
import java.util.Optional;

@RequiredArgsConstructor
@Service
public class RestaurantTableServiceImpl implements RestaurantTableService {

    private final RestaurantRepository restaurantRepository;
    private final QrCodeService qrCodeService;
    private final RestaurantTableRepository restaurantTableRepository;
    private final QrCodeRepository qrCodeRepository;

    @Override
    @Transactional
    public RestaurantTableResponseDto addTable(Long restaurantId, String tableNumber) throws IOException, WriterException {
        Restaurant restaurant = restaurantRepository.findById(restaurantId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Restaurant not found with id: " + restaurantId));

        // Prevent duplicate table
        if (restaurantTableRepository.existsByRestaurantIdAndTableNumber(restaurantId, tableNumber)) {
            throw new DuplicateResourceException(
                    "Table already exists with number: " + tableNumber);
        }

        RestaurantTable table = RestaurantTable.builder()
                .restaurant(restaurant)
                .tableNumber(tableNumber)
                .build();


        String menuUrl = qrCodeService.generateDineInUrl(restaurantId, tableNumber);
        String qrImageUrl = qrCodeService.generateQrImage(menuUrl);

        QrCode qrCode = QrCode.builder()
                .restaurant(restaurant)
                .restaurantTable(table)
                .qrType(QrType.TABLE)
                .menuUrl(menuUrl)
                .qrCodeUrl(qrImageUrl)
                .build();

        table.setQrCode(qrCode);
        qrCode.setRestaurantTable(table);

        restaurantTableRepository.save(table);
        qrCodeRepository.save(qrCode);
        return RestaurantTableResponseDto
                .builder()
                .id(table.getId())
                .tableNumber(table.getTableNumber())
                .qrCode(
                        QrCodeResponseDto
                                .builder()
                                .id(qrCode.getId())
                                .qrType(qrCode.getQrType())
                                .menuUrl(qrCode.getMenuUrl())
                                .qrCodeUrl(qrCode.getQrCodeUrl())
                                .createdAt(LocalDateTime.now())
                                .build()
                )
                .build();
    }

    @Override
    @Transactional
    public QrCodeResponseDto addTakeaway(Long restaurantId) throws IOException, WriterException {
        Restaurant restaurant = restaurantRepository.findById(restaurantId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Restaurant not found with id: " + restaurantId));

        if (qrCodeRepository.existsByRestaurantIdAndQrType(restaurantId, QrType.TAKEAWAY)) {
            throw new DuplicateResourceException(
                    "Take way already exists with number: " + restaurantId);
        }

        String menuUrl = qrCodeService.generateTakeawayUrl(restaurantId);

        String qrImageUrl = qrCodeService.generateQrImage(menuUrl);

        QrCode qrCode = QrCode.builder()
                .restaurant(restaurant)
                .restaurantTable(null)
                .qrType(QrType.TAKEAWAY)
                .menuUrl(menuUrl)
                .qrCodeUrl(qrImageUrl)
                .build();
        qrCodeRepository.save(qrCode);

        return QrCodeResponseDto
                .builder()
                .id(qrCode.getId())
                .qrType(qrCode.getQrType())
                .menuUrl(menuUrl)
                .qrCodeUrl(qrImageUrl)
                .createdAt(LocalDateTime.now())
                .build();
    }

    @Override
    public void deleteTable (Long restaurantTableId){
        restaurantTableRepository.deleteById(restaurantTableId);
    }

    public void deleteTakeaway (Long qrId) {
        qrCodeRepository.deleteById(qrId);
    }

    @Override
    public  List<RestaurantTableResponseDto> getAllRestaurantTable(){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        CustomUserDetails userDetails = (CustomUserDetails) Objects.requireNonNull(authentication).getPrincipal();

        Long restaurantId = userDetails.getRestaurantId();
        List<RestaurantTable> restaurantTables = restaurantTableRepository.findByRestaurantId(restaurantId);

        List<RestaurantTableResponseDto> restaurantTableResponseDtos = restaurantTables
                .stream()
                .map((restaurantTable)-> RestaurantTableResponseDto
                        .builder()
                        .id(restaurantTable.getId())
                        .tableNumber(restaurantTable.getTableNumber())
                        .qrCode(
                                QrCodeResponseDto
                                        .builder()
                                        .id(restaurantTable.getQrCode().getId())
                                        .qrType(restaurantTable.getQrCode().getQrType())
                                        .menuUrl(restaurantTable.getQrCode().getMenuUrl())
                                        .qrCodeUrl(restaurantTable.getQrCode().getQrCodeUrl())
                                        .createdAt(restaurantTable.getQrCode().getCreatedAt())
                                        .build()
                        ).build()
                ).toList();

        return  restaurantTableResponseDtos;
    }

    public QrCodeResponseDto getRestaurantTakeaway () {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        CustomUserDetails userDetails = (CustomUserDetails) Objects.requireNonNull(authentication).getPrincipal();
        Long restaurantId = userDetails.getRestaurantId();

//        QrCode restaurantTakeaway = qrCodeRepository.findByRestaurantIdAndQrType(restaurantId , QrType.TAKEAWAY).orElseThrow(()->new ResourceNotFoundException("Restaurant Takeaway not found"));

        Optional<QrCode> restaurantTakeaway = qrCodeRepository.findByRestaurantIdAndQrType(restaurantId, QrType.TAKEAWAY);

        if (restaurantTakeaway.isEmpty()) {
            return null;
        }

//        return QrCodeResponseDto
//                .builder()
//                .id(restaurantTakeaway.getId())
//                .qrType(restaurantTakeaway.getQrType())
//                .menuUrl(restaurantTakeaway.getMenuUrl())
//                .qrCodeUrl(restaurantTakeaway.getQrCodeUrl())
//                .createdAt(restaurantTakeaway.getCreatedAt())
//                .build();

        QrCode qrCode = restaurantTakeaway.get();
        return QrCodeResponseDto
                .builder()
                .id(qrCode.getId())
                .qrType(qrCode.getQrType())
                .menuUrl(qrCode.getMenuUrl())
                .qrCodeUrl(qrCode.getQrCodeUrl())
                .createdAt(qrCode.getCreatedAt())
                .build();
    }
}
