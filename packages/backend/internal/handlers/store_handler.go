package handlers

import (
	"dealjosh-backend/internal/db/generated"
	"dealjosh-backend/internal/store" // 🎯 Ensure this import is here
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func UpdateStoreLocationHandler(c *gin.Context) {
	idStr := c.Param("id")
	id, _ := strconv.ParseInt(idStr, 10, 32)

	var params generated.UpdateStoreLocationParams
	if err := c.ShouldBindJSON(&params); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// 🎯 Calling store.UpdateLocation (Capital U)
	updated, err := store.UpdateLocation(c.Request.Context(), int32(id), params)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, updated)
}
