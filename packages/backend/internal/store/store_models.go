package store

import "time"

// Store represents a physical business unit
type Store struct {
	ID         int       `json:"id"`
	MerchantID int       `json:"merchant_id"`
	Name       string    `json:"name"`
	Category   string    `json:"category"`
	Address    string    `json:"address"`
	Latitude   float64   `json:"latitude"`
	Longitude  float64   `json:"longitude"`
	IsPremium  bool      `json:"is_premium"`
	CreatedAt  time.Time `json:"created_at"`
}

// StoreCreateRequest is used for the Step 2 & 3 registration flow
type StoreCreateRequest struct {
	MerchantID int    `json:"merchant_id"`
	Name       string `json:"name"`
	Category   string `json:"category"`
}
