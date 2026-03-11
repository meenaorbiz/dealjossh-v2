package handlers

import (
	"dealjosh-backend/internal/merchant"
	"net/http"

	"github.com/gin-gonic/gin"
)

func CheckMerchantHandler(c *gin.Context) {
	mobile := c.Query("mobile")
	if mobile == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Mobile number is required"})
		return
	}

	// Calling the Merchant Domain Logic
	data, err := merchant.GetDeDupeContext(mobile)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, data)
}
