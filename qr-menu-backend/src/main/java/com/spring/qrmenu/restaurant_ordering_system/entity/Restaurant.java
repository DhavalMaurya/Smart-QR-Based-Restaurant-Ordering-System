package com.spring.qrmenu.restaurant_ordering_system.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Restaurant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = true)
    private String email;

    @Column(nullable = false)
    private String restaurantName;

    private String address;

    private String phoneNumber;

    @Column(length = 500)
    private String description;

    private String bannerUrl;

    private String logoUrl;

    private String primaryColor;

    private String secondaryColor;

    private String backgroundColor;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @OneToOne(mappedBy = "restaurant")
    private User user;

    @Builder.Default
    @OneToMany(
            mappedBy = "restaurant",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<Category> categories = new ArrayList<>();

    @Builder.Default
    @OneToMany(
            mappedBy = "restaurant",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<QrCode> qrCodes = new ArrayList<>();

    @Builder.Default
    @OneToMany(mappedBy = "restaurant" ,cascade = CascadeType.ALL , orphanRemoval = true)
    private List<RestaurantOrder> orders = new ArrayList<>();

}
