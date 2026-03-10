package auth

import (
	"dealjosh-backend/internal/db"
)

type MerchantContext struct {
	Mobile       string `json:"mobile"`
	IsRegistered bool   `json:"is_registered"`
	Stores       []StoreRole `json:"stores"`
}

type StoreRole struct {
	StoreID   int    `json:"store_id"`
	StoreName string `json:"store_name"`
	Role      string `json:"role"` // "owner" or "assistant"
}

func GetIdentityContext(mobile string) (*MerchantContext, error) {
	ctx := &MerchantContext{Mobile: mobile, IsRegistered: false, Stores: []StoreRole{}}

	// Check if they are Owners (Primary) or Assistants (Secondary)
	query := `
		SELECT s.id, s.name, 'owner' as role FROM stores s WHERE s.owner_mobile = ?
		UNION
		SELECT s.id, s.name, 'assistant' as role FROM stores s 
		JOIN store_members m ON s.id = m.store_id WHERE m.mobile = ?
	`

	rows, err := db.Instance.Query(query, mobile, mobile)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	for rows.Next() {
		var sr StoreRole
		if err := rows.Scan(&sr.StoreID, &sr.StoreName, &sr.Role); err == nil {
			ctx.Stores = append(ctx.Stores, sr)
			ctx.IsRegistered = true
		}
	}

	return ctx, nil
}