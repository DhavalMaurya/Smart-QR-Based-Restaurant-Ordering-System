package com.spring.qrmenu.restaurant_ordering_system.service.implementation;

import com.cloudinary.Cloudinary;
import com.google.zxing.BarcodeFormat;
import com.google.zxing.WriterException;
import com.google.zxing.client.j2se.MatrixToImageWriter;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;
import com.spring.qrmenu.restaurant_ordering_system.repository.RestaurantRepository;
import com.spring.qrmenu.restaurant_ordering_system.service.QrCodeService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class QrCodeServiceImpl implements QrCodeService {

    private final Cloudinary cloudinary;
    private final RestaurantRepository restaurantRepository;

    @Override
    public String generateDineInUrl(Long restaurantId, String tableNumber) {
            return "https://p9z7sdt1-5173.inc1.devtunnels.ms/menu/" + restaurantId + "/table/" + tableNumber;
    }

    @Override
    public String generateTakeawayUrl(Long restaurantId) {
        return "https://p9z7sdt1-5173.inc1.devtunnels.ms/menu/" + restaurantId + "/takeaway";
    }

    @Override
    public String generateQrImage(String content) throws WriterException, IOException {

        QRCodeWriter writer = new QRCodeWriter();
        BitMatrix matrix = writer.encode(content, BarcodeFormat.QR_CODE, 300, 300);

        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        MatrixToImageWriter.writeToStream(matrix, "PNG", outputStream);

//        Map<String, Object> options = Map.of(
//                "folder", "qr-menu/qr-codes"
//        );

        Map uploadResult = cloudinary.uploader()
                .upload(outputStream.toByteArray(), Map.of());

        return (String) uploadResult.get("secure_url");

    }
}
