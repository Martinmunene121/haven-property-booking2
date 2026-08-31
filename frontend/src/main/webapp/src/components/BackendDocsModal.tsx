import React, { useState } from 'react';
import { useApp } from '../context/AppContext.tsx';
import { 
  X, 
  Database, 
  Code2, 
  FileCode, 
  Copy, 
  Check, 
  Layers, 
  Server, 
  CheckCircle2,
  Terminal,
  Container,
  Rocket
} from 'lucide-react';

export const BackendDocsModal: React.FC = () => {
  const { backendDocsOpen, closeBackendDocs } = useApp();
  const [activeTab, setActiveTab] = useState<'docker' | 'compose' | 'deploy' | 'postgres' | 'pom' | 'jpa' | 'controller' | 'config'>('docker');
  const [copied, setCopied] = useState(false);

  if (!backendDocsOpen) return null;

  const POM_XML = `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" 
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.3.2</version>
        <relativePath/>
    </parent>
    <groupId>com.haven</groupId>
    <artifactId>haven-property-booking-backend</artifactId>
    <version>1.0.0-SNAPSHOT</version>
    <name>Haven Property Booking Backend</name>
    <description>Spring Boot REST API with PostgreSQL for Property Booking & Payments</description>

    <properties>
        <java.version>21</java.version>
        <jjwt.version>0.12.5</jjwt.version>
    </properties>

    <dependencies>
        <!-- Spring Boot Starters -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-security</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>

        <!-- PostgreSQL Driver -->
        <dependency>
            <groupId>org.postgresql</groupId>
            <artifactId>postgresql</artifactId>
            <scope>runtime</scope>
        </dependency>

        <!-- JWT Authentication -->
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-api</artifactId>
            <version>\${jjwt.version}</version>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-impl</artifactId>
            <version>\${jjwt.version}</version>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-jackson</artifactId>
            <version>\${jjwt.version}</version>
            <scope>runtime</scope>
        </dependency>

        <!-- Lombok & Utilities -->
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>
</project>`;

  const POSTGRES_SCHEMA = `-- Haven Property Booking PostgreSQL Schema DDL
-- Supported in PostgreSQL 14, 15, 16

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. TOWNS TABLE (5 Distinct Destination Towns)
CREATE TABLE IF NOT EXISTS towns (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    country VARCHAR(100) NOT NULL DEFAULT 'United States',
    tagline TEXT,
    cover_image TEXT NOT NULL,
    average_price NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. USERS TABLE (Clients, Hosts, Admins)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(150) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    role VARCHAR(50) DEFAULT 'CLIENT',
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. PROPERTIES TABLE
CREATE TABLE IF NOT EXISTS properties (
    id VARCHAR(50) PRIMARY KEY,
    town_id VARCHAR(50) REFERENCES towns(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    tagline TEXT,
    description TEXT NOT NULL,
    location VARCHAR(200) NOT NULL,
    address TEXT NOT NULL,
    category VARCHAR(50) NOT NULL,
    price_per_night NUMERIC(10, 2) NOT NULL,
    cleaning_fee NUMERIC(10, 2) NOT NULL DEFAULT 150.00,
    service_fee_percent NUMERIC(5, 2) NOT NULL DEFAULT 10.00,
    bedrooms INT NOT NULL DEFAULT 1,
    bathrooms NUMERIC(3, 1) NOT NULL DEFAULT 1.0,
    max_guests INT NOT NULL DEFAULT 2,
    square_feet INT NOT NULL,
    is_featured BOOLEAN DEFAULT FALSE,
    is_superhost BOOLEAN DEFAULT FALSE,
    rating NUMERIC(3, 2) DEFAULT 5.00,
    reviews_count INT DEFAULT 0,
    host_id UUID REFERENCES users(id) ON DELETE SET NULL,
    amenities JSONB DEFAULT '[]'::jsonb,
    images JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_properties_town_id ON properties(town_id);
CREATE INDEX idx_properties_category ON properties(category);
CREATE INDEX idx_properties_price ON properties(price_per_night);

-- 4. BOOKINGS TABLE
CREATE TABLE IF NOT EXISTS bookings (
    id VARCHAR(50) PRIMARY KEY,
    property_id VARCHAR(50) REFERENCES properties(id) ON DELETE RESTRICT,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    guest_name VARCHAR(150) NOT NULL,
    guest_email VARCHAR(255) NOT NULL,
    guest_phone VARCHAR(50) NOT NULL,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    nights INT NOT NULL,
    guests_count INT NOT NULL,
    base_total NUMERIC(10, 2) NOT NULL,
    cleaning_fee NUMERIC(10, 2) NOT NULL,
    service_fee NUMERIC(10, 2) NOT NULL,
    addons_total NUMERIC(10, 2) DEFAULT 0.00,
    discount_total NUMERIC(10, 2) DEFAULT 0.00,
    grand_total NUMERIC(10, 2) NOT NULL,
    payment_method VARCHAR(50) NOT NULL,
    payment_status VARCHAR(50) DEFAULT 'PAID',
    booking_status VARCHAR(50) DEFAULT 'CONFIRMED',
    access_code VARCHAR(50) NOT NULL,
    addons JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_dates ON bookings(property_id, check_in, check_out);

-- 5. PAYMENTS & TRANSACTIONS TABLE
CREATE TABLE IF NOT EXISTS payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id VARCHAR(50) REFERENCES bookings(id) ON DELETE CASCADE,
    transaction_ref VARCHAR(100) UNIQUE NOT NULL,
    amount NUMERIC(10, 2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'USD',
    payment_method VARCHAR(50) NOT NULL,
    status VARCHAR(50) DEFAULT 'SUCCESSFUL',
    gateway_response JSONB,
    paid_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);`;

  const JPA_ENTITIES = `package com.haven.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "properties")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Property {

    @Id
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "town_id", nullable = false)
    private Town town;

    @Column(nullable = false)
    private String title;

    private String tagline;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String description;

    private String location;
    private String address;
    private String category;

    @Column(name = "price_per_night", nullable = false)
    private BigDecimal pricePerNight;

    @Column(name = "cleaning_fee", nullable = false)
    private BigDecimal cleaningFee;

    @Column(name = "service_fee_percent", nullable = false)
    private BigDecimal serviceFeePercent;

    private Integer bedrooms;
    private Double bathrooms;
    private Integer maxGuests;
    private Integer squareFeet;
    private Boolean isFeatured;
    private Boolean isSuperhost;
    private Double rating;
    private Integer reviewsCount;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private List<String> amenities;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private List<String> images;
}

@Entity
@Table(name = "bookings")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Booking {

    @Id
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "property_id", nullable = false)
    private Property property;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    private String guestName;
    private String guestEmail;
    private String guestPhone;

    private LocalDate checkIn;
    private LocalDate checkOut;
    private Integer nights;
    private Integer guestsCount;

    private BigDecimal baseTotal;
    private BigDecimal cleaningFee;
    private BigDecimal serviceFee;
    private BigDecimal grandTotal;

    private String paymentMethod;
    private String paymentStatus;
    private String bookingStatus;
    private String accessCode;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
}`;

  const CONTROLLER_CODE = `package com.haven.controller;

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

    // 1. Get properties filtered by town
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

    // 4. Retrieve user's bookings
    @GetMapping("/bookings/user/{userId}")
    public ResponseEntity<List<BookingResponseDto>> getUserBookings(@PathVariable String userId) {
        return ResponseEntity.ok(bookingService.getBookingsForUser(userId));
    }

    // 5. Cancel booking
    @PostMapping("/bookings/{id}/cancel")
    public ResponseEntity<Void> cancelBooking(@PathVariable String id) {
        bookingService.cancelBooking(id);
        return ResponseEntity.noContent().build();
    }
}`;

  const APP_CONFIG = `# Spring Boot & PostgreSQL Datasource Configuration
# src/main/resources/application.properties

spring.application.name=haven-property-booking-backend
server.port=8080

# PostgreSQL Database Configuration
spring.datasource.url=jdbc:postgresql://localhost:5432/haven_db
spring.datasource.username=postgres
spring.datasource.password=your_secure_password
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA & Hibernate Settings
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

# JWT Security Secret
haven.jwt.secret=9a6747f6f12c5f1cd340070497960484b26fb0f3c2ac404b8245fc1db5114d59
haven.jwt.expiration-ms=86400000

# Payment Gateway (Stripe / M-Pesa / Escrow)
payment.gateway.mode=sandbox
payment.gateway.api-key=sk_test_haven_production_key`;

  const DOCKERFILE_CODE = `# Stage 1: Build React SPA
FROM node:20-alpine AS builder
WORKDIR /app

# Copy package manifests & install dependencies
COPY package*.json ./
RUN npm install

# Copy source code and compile production bundle
COPY . .
RUN npm run build

# Stage 2: Production Nginx Server (~25MB Image)
FROM nginx:alpine

# Copy custom Nginx configuration for SPA routing & gzip
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy compiled static assets from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose HTTP port 80
EXPOSE 80

# Start Nginx in foreground
CMD ["nginx", "-g", "daemon off;"]`;

  const DOCKER_COMPOSE_CODE = `services:
  haven-stay-app:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: haven-property-app
    restart: unless-stopped
    ports:
      - "3000:80"
    environment:
      - NODE_ENV=production
    healthcheck:
      test: ["CMD", "wget", "-qO-", "http://localhost:80/"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 5s`;

  const DEPLOY_COMMANDS = `# ==========================================
# 1. LOCAL DOCKER COMPOSE DEPLOYMENT
# ==========================================
# Build & start container in background
docker compose up -d --build

# View application at: http://localhost:3000

# Check container status
docker compose ps

# View live logs
docker compose logs -f

# ==========================================
# 2. GOOGLE CLOUD RUN DEPLOYMENT (Recommended)
# ==========================================
# Submit build to Google Artifact Registry
gcloud builds submit --tag gcr.io/YOUR_GCP_PROJECT/haven-property-app

# Deploy to Cloud Run with auto-scaling & HTTPS
gcloud run deploy haven-property-app \\
  --image gcr.io/YOUR_GCP_PROJECT/haven-property-app \\
  --platform managed \\
  --region us-central1 \\
  --allow-unauthenticated \\
  --port 80

# ==========================================
# 3. LINUX VPS / DOCKER HOST (Ubuntu/Debian)
# ==========================================
# Build & tag image
docker build -t haven-property-app:latest .

# Run on public ports
docker run -d \\
  --name haven-app \\
  -p 80:80 \\
  --restart always \\
  haven-property-app:latest`;

  const getActiveCode = () => {
    switch (activeTab) {
      case 'docker': return DOCKERFILE_CODE;
      case 'compose': return DOCKER_COMPOSE_CODE;
      case 'deploy': return DEPLOY_COMMANDS;
      case 'pom': return POM_XML;
      case 'postgres': return POSTGRES_SCHEMA;
      case 'jpa': return JPA_ENTITIES;
      case 'controller': return CONTROLLER_CODE;
      case 'config': return APP_CONFIG;
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getActiveCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div 
        id="backend-docs-modal"
        className="relative w-full max-w-5xl bg-stone-950 text-white rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col border border-stone-800"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-stone-900 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400">
              <Container className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-serif font-bold text-white">Docker & Cloud Architecture</h2>
                <span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded text-[10px] font-mono font-bold">
                  Docker • Nginx Alpine • Cloud Run
                </span>
              </div>
              <p className="text-xs text-stone-400">
                Multi-stage container builds, Docker Compose, Spring Boot JPA specs, and deployment configurations
              </p>
            </div>
          </div>

          <button
            onClick={closeBackendDocs}
            className="p-2 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center justify-between px-6 bg-stone-900/60 border-b border-stone-800 overflow-x-auto text-xs">
          <div className="flex gap-1 py-2">
            <button
              onClick={() => setActiveTab('docker')}
              className={`px-3 py-2 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'docker' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-white'
              }`}
            >
              <Container className="w-3.5 h-3.5" />
              <span>Dockerfile</span>
            </button>

            <button
              onClick={() => setActiveTab('compose')}
              className={`px-3 py-2 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'compose' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>docker-compose.yml</span>
            </button>

            <button
              onClick={() => setActiveTab('deploy')}
              className={`px-3 py-2 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'deploy' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-white'
              }`}
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>Deploy Commands</span>
            </button>

            <button
              onClick={() => setActiveTab('postgres')}
              className={`px-3 py-2 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'postgres' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-white'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>PostgreSQL Schema (DDL)</span>
            </button>

            <button
              onClick={() => setActiveTab('pom')}
              className={`px-3 py-2 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'pom' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Maven pom.xml</span>
            </button>

            <button
              onClick={() => setActiveTab('jpa')}
              className={`px-3 py-2 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'jpa' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-white'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>JPA Entities</span>
            </button>

            <button
              onClick={() => setActiveTab('controller')}
              className={`px-3 py-2 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'controller' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-white'
              }`}
            >
              <Server className="w-3.5 h-3.5" />
              <span>Spring REST Controllers</span>
            </button>

            <button
              onClick={() => setActiveTab('config')}
              className={`px-3 py-2 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'config' ? 'bg-amber-500 text-stone-950 font-bold' : 'text-stone-400 hover:text-white'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>application.properties</span>
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-lg flex items-center gap-1.5 font-semibold text-xs transition-colors cursor-pointer border border-stone-700"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Code'}</span>
          </button>
        </div>

        {/* Code Content */}
        <div className="p-6 overflow-y-auto font-mono text-xs text-stone-300 bg-stone-950/90 leading-relaxed">
          <pre className="overflow-x-auto p-4 bg-stone-900/90 rounded-xl border border-stone-800">
            <code>{getActiveCode()}</code>
          </pre>
        </div>

        {/* Footer info */}
        <div className="px-6 py-3 bg-stone-900 border-t border-stone-800 flex items-center justify-between text-xs text-stone-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Architecture synchronized with React frontend state and database model</span>
          </div>
          <button
            onClick={closeBackendDocs}
            className="px-4 py-1.5 bg-stone-800 hover:bg-stone-700 text-white rounded-lg"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  );
};
