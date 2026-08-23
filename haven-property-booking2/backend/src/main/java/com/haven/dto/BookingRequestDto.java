package com.haven.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
public class BookingRequestDto {

    @NotBlank
    private String propertyId;

    private String userId;

    @NotBlank
    private String guestName;

    @Email
    @NotBlank
    private String guestEmail;

    @NotBlank
    private String guestPhone;

    @NotNull
    private LocalDate checkIn;

    @NotNull
    private LocalDate checkOut;

    @NotNull
    private Integer guestsCount;

    @NotBlank
    private String paymentMethod;

    private List<String> addons;
    private BigDecimal grandTotal;
}
