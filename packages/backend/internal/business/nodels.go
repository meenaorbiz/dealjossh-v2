package business

import (
	"database/sql"
	"time"
)

// 🏢 1. The Core Store Entity
type Store struct {
	ID          int            `json:"id"`
	Name        string         `json:"name"`
	Category    string         `json:"category"`
	StoreMobile string         `json:"store_mobile"` // +91... String for Click-to-Call
	EmailID     sql.NullString `json:"merchant_emailid"`
	Website     sql.NullString `json:"store_website"`
}

// 📍 2. The Hyper-Local Address (Separated for Geo-Performance)
type StoreAddress struct {
	StoreID   int     `json:"store_id"`
	RoadName  string  `json:"road_name"`
	Landmark  string  `json:"landmark"`
	City      string  `json:"city"`
	State     string  `json:"state"`
	PIN       string  `json:"pin"`
	Latitude  float64 `json:"lat"`
	Longitude float64 `json:"long"`
}

// 🖼️ 3. The Gallery (One Store -> Many Pictures)
type StorePicture struct {
	ID        int    `json:"id"`
	StoreID   int    `json:"store_id"`
	ImageURL  string `json:"image_url"`
	IsPrimary bool   `json:"is_primary"`
}

// 🏷️ 4. The Deal Lifecycle
type Deal struct {
	ID          int       `json:"id"`
	StoreID     int       `json:"store_id"`
	DealTypeID  int       `json:"deal_type_id"`
	Title       string    `json:"title"`
	Description string    `json:"description"`
	EndTime     time.Time `json:"end_time"`
	IsActive    bool      `json:"is_active"`
}

// 🕵️ 5. THE COMPOSITE VIEW (The "Sister's Login" Bucket)
// This struct is used by the Repository to JOIN all tables into one UI response.
type StoreAccess struct {
	// From store_access table
	StoreID        int    `json:"store_id"`
	MerchantMobile string `json:"merchant_mobile"`
	MerchantName   string `json:"merchant_name"`
	Role           string `json:"role"` // OWNER or ASSISTANT

	// Joined from stores, store_pictures, and store_addresses
	StoreName    string `json:"store_name"`
	StoreMobile  string `json:"store_mobile"`
	PrimaryImage string `json:"primary_image"`
	RoadName     string `json:"road_name"`
	City         string `json:"city"`
}
