-- name: CreateStore :one
INSERT INTO stores (merchant_id, name, category)
VALUES (?, ?, ?)
RETURNING *;

-- name: UpdateStoreLocation :one
UPDATE stores 
SET 
    unit_number = ?, 
    street_name = ?, 
    landmark = ?, 
    city = ?, 
    state = ?, 
    pincode = ?, 
    full_address = ?, 
    latitude = ?, 
    longitude = ?
WHERE id = ?
RETURNING *;

-- name: GetStoreByID :one
SELECT * FROM stores WHERE id = ? LIMIT 1;