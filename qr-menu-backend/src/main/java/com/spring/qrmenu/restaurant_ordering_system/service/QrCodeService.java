package com.spring.qrmenu.restaurant_ordering_system.service;

import com.google.zxing.WriterException;

import java.io.IOException;

public interface QrCodeService {
//    String createQr (AddRestaurantTableDto addRestaurantTableDto);
     String generateQrImage (String content) throws WriterException, IOException;
     String generateTakeawayUrl(Long restaurantId);
    String generateDineInUrl(Long restaurantId , String tableNumber);

}
