package main

import (
	"dealjosh-backend/internal/api/handlers"
	"dealjosh-backend/internal/db"
	"github.com/gin-gonic/gin"
	"github.com/gin-contrib/cors"
)

func main() {
	// 1. Init DB - The path assumes you are running from packages/backend/cmd/api
	db.InitDB("../../dealjosh.sqlite")
	db.CreateSchema()

	r := gin.Default()

	// 2. Requirement: CORS for IDX Cloud Workstations
	// Allows the frontend on port 9000 to talk to the backend on port 8080
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"*"},
		AllowMethods:     []string{"GET", "POST", "PUT", "PATCH", "DELETE"},
		AllowHeaders:     []string{"Origin", "Authorization", "Content-Type"},
	}))

	// 3. Initialize Handlers (Dependency Injection)
	authHandler := handlers.NewAuthHandler()

	// 4. Routes Grouping
	v1 := r.Group("/api/v1")
	{
		// Identity & De-dupe Check
		v1.GET("/auth/check", authHandler.CheckIdentity)
	}

	// Run on Port 8080
	r.Run(":8080")
}