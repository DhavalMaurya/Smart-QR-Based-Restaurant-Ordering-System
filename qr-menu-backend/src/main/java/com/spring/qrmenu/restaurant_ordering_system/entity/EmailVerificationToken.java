package com.spring.qrmenu.restaurant_ordering_system.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Date;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class EmailVerificationToken {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "userId" , nullable = false)
    private User user;

    @Column(unique = true , nullable = false)
    private String token;

    @Column(nullable = false)
    private LocalDateTime expireAt;

    @CreationTimestamp
    private LocalDateTime createdAt;

}
