package com.spring.qrmenu.restaurant_ordering_system.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.spring.qrmenu.restaurant_ordering_system.entity.type.OrderType;
import com.spring.qrmenu.restaurant_ordering_system.entity.type.Status;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class RestaurantOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne()
    @JoinColumn(name = "restaurantId" ,nullable = false)
    @JsonIgnore
    private Restaurant restaurant;

    @ManyToOne()
    @JoinColumn(name = "tableId")
    private RestaurantTable table;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "table_session_id") // Made nullable for Takeaway
    private TableSession tableSession;

    @OneToMany( mappedBy = "order",fetch = FetchType.EAGER , cascade = CascadeType.ALL , orphanRemoval = true)
    private List<OrderItem> orderItems = new ArrayList<>();

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private Status status;

    @Enumerated(EnumType.STRING)
    private OrderType orderType = OrderType.DINE_IN;

    private String customerName; // For takeaway orders

    @Column(length = 255)
    private String guestId; // Identifies the returning customer device

    @CreationTimestamp
    private LocalDateTime createdAt;
}
