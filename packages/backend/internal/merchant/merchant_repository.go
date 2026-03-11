package merchant

import (
	"context"
	"database/sql"

	// 🎯 Alias the imports to avoid the 'db redeclared' error
	appdb "dealjosh-backend/internal/db"
	"dealjosh-backend/internal/db/generated"
)

func GetDeDupeContext(mobile string) (*MerchantContext, error) {
	// 🎯 Use the generated package name 'generated'
	q := generated.New(appdb.Instance)
	ctx := context.Background()

	// 1. Check Merchant Identity
	m, err := q.GetMerchantByMobile(ctx, mobile)

	if err != nil {
		if err == sql.ErrNoRows {
			return &MerchantContext{IsRegistered: false, OwnedStores: []StoreSummary{}}, nil
		}
		return nil, err
	}

	// 2. Fetch stores
	dbStores, err := q.GetStoresByMerchant(ctx, m.ID)

	// ... logic to convert dbStores to StoreSummary
	return &MerchantContext{
		IsRegistered: true,
		Merchant:     &Merchant{ID: int(m.ID), OwnerName: m.OwnerName},
		// ...
	}, nil
}
