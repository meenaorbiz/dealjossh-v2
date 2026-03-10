package utils

import (
	"fmt"
	"time"
)

// GeneratePunchyPhrase - Capital 'G' makes it public/exported
func GeneratePunchyPhrase(productName string, dealType string) string {
	month := time.Now().Month()

	seasonPrefix := "🔥 Dhamaka Offer!"
	if month == time.October || month == time.November {
		seasonPrefix = "🪔 Diwali Special!"
	} else if month == time.December || month == time.January {
		seasonPrefix = "🎊 Shaadi Season Dhamaka!"
	}

	switch dealType {
	case "bogo":
		return fmt.Sprintf("%s Buy 1 Get 1 FREE on %s. Ek kharido, ek muft paao! ✨", seasonPrefix, productName)
	case "cashback":
		return fmt.Sprintf("%s %s par bhari bachat! Get instant points and save big. 💰", seasonPrefix, productName)
	default:
		return fmt.Sprintf("%s %s par sabse badi chhoot! Aisa mauka phir nahi milega. Loot lo! 🛍️", seasonPrefix, productName)
	}
}
