CREATE TABLE stores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    merchant_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    
    -- 📍 Location Details
    unit_number TEXT,
    street_name TEXT,
    landmark TEXT,
    city TEXT,
    state TEXT,
    pincode TEXT,
    full_address TEXT,
    latitude REAL,
    longitude REAL,
    
    is_premium BOOLEAN DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (merchant_id) REFERENCES merchants(id)
);