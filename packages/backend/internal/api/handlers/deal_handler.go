package handlers

import (
	"net/http"
	"path/filepath"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"

	// These must match your go.mod name: dealjosh-backend
	"dealjosh-backend/internal/db"
	"dealjosh-backend/internal/utils"
)

// DealRequest captures all fields (Common + Specifics)
type DealRequest struct {
	StoreID     int    `form:"store_id"`
	ProductName string `form:"product_name" binding:"required"`
	Description string `form:"description"`
	DealType    string `form:"type" binding:"required"`
	StartDate   string `form:"start_date" binding:"required"`
	EndDate     string `form:"end_date" binding:"required"`
	StartTime   string `form:"start_time"`
	EndTime     string `form:"end_time"`
	Recurring   string `form:"recurring_days"` // JSON string of days
	Specifics   string `form:"specifics"`      // JSON string of deal details
}

// CreateDealHandler manages the workflow: Parse -> AI -> DB -> QR -> Response
func CreateDealHandler(c *gin.Context) {
	// 1. INPUT: Bind the Multipart Form
	var req DealRequest
	if err := c.ShouldBind(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Check your form: " + err.Error()})
		return
	}

	// 2. IMAGE: Handle Product Photo (Point 3)
	file, _ := c.FormFile("image")
	var imagePath string
	if file != nil {
		// Unique filename to prevent overwriting
		filename := uuid.New().String() + filepath.Ext(file.Filename)
		imagePath = "uploads/deals/" + filename
		if err := c.SaveUploadedFile(file, imagePath); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not save image"})
			return
		}
	}

	// 3. AI: Generate description if empty (Point 4)
	if req.Description == "" {
		req.Description = utils.GeneratePunchyPhrase(req.ProductName, req.DealType)
	}

	// 4. DATABASE: Atomic Insert into SQLite (Point 8)
	query := `
		INSERT INTO deals (
			store_id, deal_type, product_name, description, 
			image_url, specifics, start_date, end_date, 
			recurring_config, created_at
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`

	result, err := db.Instance.Exec(query,
		req.StoreID,
		req.DealType,
		req.ProductName,
		req.Description,
		imagePath,
		req.Specifics,
		req.StartDate+" "+req.StartTime,
		req.EndDate+" "+req.EndTime,
		req.Recurring,
		time.Now(),
	)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Database error: " + err.Error()})
		return
	}

	// 5. QR: Generate QR Code via Utility (Point 9)
	newID, _ := result.LastInsertId()
	qrDataURI, err := utils.GenerateDealQR(newID)
	if err != nil {
		// Non-critical error: inform user deal is saved but QR failed
		c.JSON(http.StatusOK, gin.H{
			"message": "🚀 Deal is Live! (QR code failed)",
			"deal_id": newID,
		})
		return
	}

	// 6. OUTPUT: Return data for the Flyer Modal (Point 10)
	c.JSON(http.StatusOK, gin.H{
		"message":     "🚀 Deal is Live!",
		"deal_id":     newID,
		"qr_code":     qrDataURI,
		"description": req.Description,
		"image_url":   imagePath,
	})
}

// SuggestDescriptionHandler for the standalone "Magic Wand" button
func SuggestDescriptionHandler(c *gin.Context) {
	product := c.Query("product")
	dtype := c.Query("type")

	if product == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Need product name"})
		return
	}

	suggestion := utils.GeneratePunchyPhrase(product, dtype)
	c.JSON(http.StatusOK, gin.H{"suggestion": suggestion})
}