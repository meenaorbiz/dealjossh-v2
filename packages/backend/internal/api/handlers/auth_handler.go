package handlers

import (
	"dealjosh-backend/internal/auth"
	"net/http"

	"github.com/gin-gonic/gin"
)

// AuthHandler holds dependencies for authentication routes.
// Tomorrow, we can add things like *sql.DB or an SMSClient here.
type AuthHandler struct{}

// NewAuthHandler initializes and returns a pointer to the handler.
func NewAuthHandler() *AuthHandler {
	return &AuthHandler{}
}

// CheckIdentity handles Requirement 1 & 4 (De-dupe & Context Check).
func (h *AuthHandler) CheckIdentity(c *gin.Context) {
	mobile := c.Query("mobile")

	// Light validation in the handler
	if len(mobile) != 10 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid 10-digit mobile number"})
		return
	}

	// 🕵️ Heavy Lifting: Call the Identity Service to check DB
	context, err := auth.GetIdentityContext(mobile)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Database lookup failed"})
		return
	}

	// Return the merchant's "Context" (Are they registered? Are they an assistant?)
	c.JSON(http.StatusOK, context)
}
