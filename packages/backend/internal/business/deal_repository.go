package business

import "database/sql"

type DealRepository struct {
	db *sql.DB
}

func NewDealRepository(db *sql.DB) *DealRepository {
	return &DealRepository{db: db}
}

// Marks deals as expired (Used by the Worker)
func (r *DealRepository) MarkExpiredDeals() (int64, error) {
	res, err := r.db.Exec("UPDATE deals SET is_active = 0 WHERE end_time < CURRENT_TIMESTAMP AND is_active = 1")
	if err != nil {
		return 0, err
	}
	return res.RowsAffected()
}
