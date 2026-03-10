package business

import "database/sql"

type StoreRepository struct {
	db *sql.DB
}

func NewStoreRepository(db *sql.DB) *StoreRepository {
	return &StoreRepository{db: db}
}

// Fetches Store + Address + Picture context
func (r *StoreRepository) GetMerchantFullContext(mobile string) ([]StoreAccess, error) {
	query := `
		SELECT 
			s.id, s.name, s.store_mobile, sa.role, 
			COALESCE(p.image_url, ''), a.road_name, a.city
		FROM stores s
		JOIN store_access sa ON s.id = sa.store_id
		LEFT JOIN store_pictures p ON s.id = p.store_id AND p.is_primary = 1
		JOIN store_addresses a ON s.id = a.store_id
		WHERE sa.merchant_mobile = ?`

	rows, err := r.db.Query(query, mobile)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var list []StoreAccess
	for rows.Next() {
		var sa StoreAccess
		err := rows.Scan(
			&sa.StoreID, &sa.StoreName, &sa.StoreMobile, 
			&sa.Role, &sa.PrimaryImage, &sa.RoadName, &sa.City,
		)
		if err != nil {
			return nil, err
		}
		list = append(list, sa)
	}
	return list, nil
}