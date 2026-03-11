package store

import (
	"context"
	appdb "dealjosh-backend/internal/db"
	"dealjosh-backend/internal/db/generated"
)

// UpdateLocation MUST be Capitalized to be exported
func UpdateLocation(ctx context.Context, id int32, params generated.UpdateStoreLocationParams) (generated.Store, error) {
	q := generated.New(appdb.Instance)

	// Ensure the ID from the URL is mapped to the SQL params
	params.ID = id

	return q.UpdateStoreLocation(ctx, params)
}
