package com.haven.dto;

import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@Builder
public class BookingResponseDto {
    private String id;
    private String propertyId;
    private String propertyTitle;
    private String townName;
    private String location;
    private String guestName;
    private String guestEmail;
    private LocalDate checkIn;
    private LocalDate checkOut;
    private Integer nights;
    private Integer guestsCount;
    private BigDecimal grandTotal;
    private String paymentMethod;
    private String paymentStatus;
    private String bookingStatus;
    private String accessCode;
    private String transactionId;
    private String createdAt;
}
