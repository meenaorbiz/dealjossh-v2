package db

import "log"

func CreateSchema() {
	schema := `
	-- Stores the official merchant identity
	CREATE TABLE IF NOT EXISTS merchants (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		primary_mobile TEXT UNIQUE NOT NULL,
		owner_name TEXT,
		is_premium INTEGER DEFAULT 0,
		created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
	);

	-- Stores the relationship for De-dupe (Primary/Assistant)
	CREATE TABLE IF NOT EXISTS store_members (
		store_id INTEGER,
		mobile TEXT,
		role TEXT DEFAULT 'assistant', -- 'owner' or 'assistant'
		PRIMARY KEY (store_id, mobile)
	);

	-- FSM PERSISTENCE: Requirement 2 (Saves drafts before final submit)
	CREATE TABLE IF NOT EXISTS registration_drafts (
		mobile TEXT PRIMARY KEY,
		payload TEXT, -- JSON string of the FSM state
		updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
	);
	`
	_, err := Instance.Exec(schema)
	if err != nil {
		log.Fatalf("❌ Schema creation failed: %v", err)
	}
}
