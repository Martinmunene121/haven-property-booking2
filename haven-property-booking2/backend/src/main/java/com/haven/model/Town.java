package com.haven.model;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;

@Entity
@Table(name = "towns")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Town {

    @Id
    private String id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String state;

    @Column(nullable = false)
    private String country;

    @Column(columnDefinition = "TEXT")
    private String tagline;

    @Column(name = "cover_image", nullable = false)
    private String coverImage;

    @Column(name = "average_price", nullable = false)
    private BigDecimal averagePrice;
}
