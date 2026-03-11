-- name: GetMerchantByMobile :one
SELECT * FROM merchants 
WHERE primary_mobile = ? LIMIT 1;

-- name: GetStoresByMerchant :many
SELECT * FROM stores 
WHERE merchant_id = ?;