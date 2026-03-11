package merchant

type Merchant struct {
	ID            int    `json:"id"`
	PrimaryMobile string `json:"primary_mobile"`
	OwnerName     string `json:"owner_name"`
}

type StoreSummary struct {
	ID   int    `json:"id"`
	Name string `json:"name"`
}

type MerchantContext struct {
	IsRegistered bool           `json:"is_registered"`
	Merchant     *Merchant      `json:"merchant,omitempty"`
	OwnedStores  []StoreSummary `json:"owned_stores"`
}
