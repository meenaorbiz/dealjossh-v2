package business // ✅ MUST be the first line

import (
	"log"
)

// MerchantService orchestrates different repositories
type MerchantService struct {
	storeRepo *StoreRepository
	dealRepo  *DealRepository
}

// NewMerchantService links our Lego blocks together
// Note: Capital letters 'N', 'M', 'S' make this visible to main.go
func NewMerchantService(sRepo *StoreRepository, dRepo *DealRepository) *MerchantService {
	return &MerchantService{
		storeRepo: sRepo,
		dealRepo:  dRepo,
	}
}

// ResolveMerchantIdentity handles the "Sister Test" (9876543210)
// It pulls Store + Role + Address + Picture in one unified Go slice.
func (s *MerchantService) ResolveMerchantIdentity(mobile string) ([]StoreAccess, bool) {
	log.Printf("🔍 Service: Resolving identity for mobile: %s", mobile)

	stores, err := s.storeRepo.GetMerchantFullContext(mobile)

	// If database error or no stores found (New Merchant/User)
	if err != nil || len(stores) == 0 {
		if err != nil {
			log.Printf("❌ DB Error in Service: %v", err)
		}
		return nil, false
	}

	return stores, true
}

// DailyCleanup is called by our Background Worker (the Janitor)
func (s *MerchantService) DailyCleanup() {
	count, err := s.dealRepo.MarkExpiredDeals()
	if err != nil {
		log.Printf("❌ Cleanup Error: %v", err)
		return
	}
	if count > 0 {
		log.Printf("🧹 Cleanup: Archived %d expired deals", count)
	}
}
