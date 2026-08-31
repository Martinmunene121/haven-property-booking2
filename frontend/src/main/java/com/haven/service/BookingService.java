package com.haven.service;

import com.haven.dto.BookingRequestDto;
import com.haven.dto.BookingResponseDto;
import com.haven.model.Booking;
import com.haven.model.Property;
import com.haven.repository.BookingRepository;
import com.haven.repository.PropertyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Random;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final PropertyRepository propertyRepository;
    private final Random random = new Random();

    @Transactional
    public BookingResponseDto processBookingAndPayment(BookingRequestDto request) {
        Property property = propertyRepository.findById(request.getPropertyId())
                .orElseThrow(() -> new RuntimeException("Property not found: " + request.getPropertyId()));

        long nights = ChronoUnit.DAYS.between(request.getCheckIn(), request.getCheckOut());
        if (nights <= 0) {
            throw new IllegalArgumentException("Check-out date must be after check-in date");
        }

        BigDecimal baseTotal = property.getPricePerNight().multiply(BigDecimal.valueOf(nights));
        BigDecimal cleaningFee = property.getCleaningFee();
        BigDecimal serviceFee = baseTotal.multiply(property.getServiceFeePercent()).divide(BigDecimal.valueOf(100));
        BigDecimal grandTotal = request.getGrandTotal() != null ? request.getGrandTotal() : baseTotal.add(cleaningFee).add(serviceFee);

        String bookingId = "HVN-" + (2026) + "-" + (1000 + random.nextInt(9000));
        String accessCode = "#" + (1000 + random.nextInt(9000)) + "*";
        String transactionId = "TXN-" + System.currentTimeMillis() + "-" + (100 + random.nextInt(900));

        Booking booking = Booking.builder()
                .id(bookingId)
                .property(property)
                .guestName(request.getGuestName())
                .guestEmail(request.getGuestEmail())
                .guestPhone(request.getGuestPhone())
                .checkIn(request.getCheckIn())
                .checkOut(request.getCheckOut())
                .nights((int) nights)
                .guestsCount(request.getGuestsCount())
                .baseTotal(baseTotal)
                .cleaningFee(cleaningFee)
                .serviceFee(serviceFee)
                .grandTotal(grandTotal)
                .paymentMethod(request.getPaymentMethod())
                .paymentStatus("PAID")
                .bookingStatus("CONFIRMED")
                .accessCode(accessCode)
                .transactionId(transactionId)
                .createdAt(LocalDateTime.now())
                .build();

        Booking saved = bookingRepository.save(booking);
        return mapToDto(saved);
    }

    public List<BookingResponseDto> getBookingsForUser(String userEmail) {
        return bookingRepository.findByGuestEmailOrderByCreatedAtDesc(userEmail)
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public void cancelBooking(String id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found: " + id));
        booking.setBookingStatus("CANCELLED");
        bookingRepository.save(booking);
    }

    private BookingResponseDto mapToDto(Booking b) {
        return BookingResponseDto.builder()
                .id(b.getId())
                .propertyId(b.getProperty().getId())
                .propertyTitle(b.getProperty().getTitle())
                .townName(b.getProperty().getTown() != null ? b.getProperty().getTown().getName() : "")
                .location(b.getProperty().getLocation())
                .guestName(b.getGuestName())
                .guestEmail(b.getGuestEmail())
                .checkIn(b.getCheckIn())
                .checkOut(b.getCheckOut())
                .nights(b.getNights())
                .guestsCount(b.getGuestsCount())
                .grandTotal(b.getGrandTotal())
                .paymentMethod(b.getPaymentMethod())
                .paymentStatus(b.getPaymentStatus())
                .bookingStatus(b.getBookingStatus())
                .accessCode(b.getAccessCode())
                .transactionId(b.getTransactionId())
                .createdAt(b.getCreatedAt().format(DateTimeFormatter.ofPattern("MMM dd, yyyy HH:mm")))
                .build();
    }
}
