package utils

import (
	"encoding/base64"
	"fmt"
	"github.com/skip2/go-qrcode"
)

// GenerateDealQR creates a Base64 string of a QR code for a specific Deal ID
func GenerateDealQR(dealID int64) (string, error) {
	// The URL the customer scans (Point 9)
	// Tomorrow we will route this to a "Deal Detail" page
	dealURL := fmt.Sprintf("https://dealjosh.com/d/%d", dealID)
	
	// Generate PNG bytes
	var png []byte
	png, err := qrcode.Encode(dealURL, qrcode.Medium, 256)
	if err != nil {
		return "", err
	}

	// Return as Data URI (Base64) for easy Frontend display
	return "data:image/png;base64," + base64.StdEncoding.EncodeToString(png), nil
}