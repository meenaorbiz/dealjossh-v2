package main

import (
	"dealjosh-backend/internal/api/handlers"
	"dealjosh-backend/internal/db"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	// 1. Init DB - The path assumes you are running from packages/backend/cmd/api
	// Note: On Mac, this will create the file in the backend folder
	db.InitDB("./dealjosh.sqlite")
	db.CreateSchema()

	r := gin.Default()

	// 2. UPDATED: Robust Local CORS Configuration
	r.Use(cors.New(cors.Config{
		// Allow both the Vite default port and any potential IDX leftovers
		AllowOrigins: []string{
			"http://localhost:5173",
			"http://127.0.0.1:5173",
		},
		AllowMethods: []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"},
		AllowHeaders: []string{
			"Origin",
			"Authorization",
			"Content-Type",
			"Accept",
		},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	// 3. Initialize Handlers
	authHandler := handlers.NewAuthHandler()

	// 4. Routes Grouping
	v1 := r.Group("/api/v1")
	{
		// Identity & De-dupe Check
		v1.GET("/auth/check", authHandler.CheckIdentity)
	}

	// Run on Port 8080
	// On Mac, you might see a popup asking to "Allow incoming connections" - Click Allow!
	r.Run(":8080")
}
