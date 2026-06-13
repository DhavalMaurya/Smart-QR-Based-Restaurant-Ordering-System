package com.spring.qrmenu.restaurant_ordering_system.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.spring.qrmenu.restaurant_ordering_system.entity.type.QrType;
import jakarta.persistence.*;
import jakarta.persistence.Table;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(
//        uniqueConstraints = {
//                @UniqueConstraint(name = "qrCodeUniqueConstraints",columnNames = {"restaurant_id" , "table_id" , "qr_type"})
//        }
)
public class QrCode {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "restaurant_id" , nullable = false)
    @JsonIgnore
    private Restaurant restaurant;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private QrType qrType;

//    @OneToOne(fetch = FetchType.EAGER)
//    @JoinColumn(name = "table_id")
//    private RestaurantTable restaurantTable;

    @OneToOne(mappedBy = "qrCode")
    private RestaurantTable restaurantTable;

    @Column(nullable = false)
    private String menuUrl;

    @Column(nullable = false)
    private String qrCodeUrl;

    @CreationTimestamp
    private LocalDateTime createdAt;

}
