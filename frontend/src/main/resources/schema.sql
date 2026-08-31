-- Haven Property Booking PostgreSQL Schema DDL

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. TOWNS TABLE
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

-- 2. USERS TABLE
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
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. BOOKINGS TABLE
CREATE TABLE IF NOT EXISTS bookings (
    id VARCHAR(50) PRIMARY KEY,
    property_id VARCHAR(50) REFERENCES properties(id) ON DELETE RESTRICT,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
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
    transaction_id VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
