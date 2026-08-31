package com.haven.controller;

import com.haven.dto.BookingRequestDto;
import com.haven.dto.BookingResponseDto;
import com.haven.model.Property;
import com.haven.service.BookingService;
import com.haven.service.PropertyService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class HavenApiController {

    private final PropertyService propertyService;
    private final BookingService bookingService;

    // 1. Get properties filtered by town and category
    @GetMapping("/properties")
    public ResponseEntity<List<Property>> getProperties(
            @RequestParam(required = false) String town,
            @RequestParam(required = false) String category) {
        return ResponseEntity.ok(propertyService.findProperties(town, category));
    }

    // 2. Get single property details
    @GetMapping("/properties/{id}")
    public ResponseEntity<Property> getPropertyById(@PathVariable String id) {
        return ResponseEntity.ok(propertyService.getPropertyById(id));
    }

    // 3. Create & Pay for Booking (Spring Boot + Postgres Transaction)
    @PostMapping("/bookings/checkout")
    public ResponseEntity<BookingResponseDto> createAndPayBooking(
            @Valid @RequestBody BookingRequestDto request) {
        BookingResponseDto confirmation = bookingService.processBookingAndPayment(request);
        return new ResponseEntity<>(confirmation, HttpStatus.CREATED);
    }

    // 4. Retrieve user's bookings by email
    @GetMapping("/bookings/user/{email}")
    public ResponseEntity<List<BookingResponseDto>> getUserBookings(@PathVariable String email) {
        return ResponseEntity.ok(bookingService.getBookingsForUser(email));
    }

    // 5. Cancel booking
    @PostMapping("/bookings/{id}/cancel")
    public ResponseEntity<Void> cancelBooking(@PathVariable String id) {
        bookingService.cancelBooking(id);
        return ResponseEntity.noContent().build();
    }
}
