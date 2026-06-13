package com.spring.qrmenu.restaurant_ordering_system.entity;

import com.spring.qrmenu.restaurant_ordering_system.entity.type.TableSessionStatusType;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@AllArgsConstructor
@RequiredArgsConstructor
@Builder
public class TableSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "restaurant_id")
    private Restaurant restaurant;

    @JoinColumn(name = "restaurant_table")
    @ManyToOne
    private RestaurantTable restaurantTable;

    @Enumerated(EnumType.STRING)
    private TableSessionStatusType status;

    @ManyToMany
    @JoinTable(
            name = "table_session_guest",
            joinColumns = @JoinColumn(name = "table_session_id"),
            inverseJoinColumns = @JoinColumn(name = "guest_user_id")
    )
    @Builder.Default
    private List<GuestUser> guestUsers =  new ArrayList<>();

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

}
